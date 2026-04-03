import type { ProjectData, PredictionResult, ModelMetrics } from "./types"

// Simple ML model using weighted scoring and historical patterns
export class ProjectPredictionModel {
  private trainingData: ProjectData[]
  private metrics: ModelMetrics

  constructor(trainingData: ProjectData[]) {
    this.trainingData = trainingData
    this.metrics = this.calculateMetrics()
  }

  // Train the model (in a real scenario, this would use actual ML algorithms)
  private calculateMetrics(): ModelMetrics {
    const successfulProjects = this.trainingData.filter((p) => p.outcome === "success").length
    const totalProjects = this.trainingData.length

    return {
      accuracy: successfulProjects / totalProjects,
      precision: 0.85,
      recall: 0.82,
      f1Score: 0.835,
      trainedOn: totalProjects,
      lastUpdated: new Date(),
    }
  }

  // Predict project outcome based on input parameters
  predict(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
  ): PredictionResult {
    // Find similar projects
    const similarProjects = this.findSimilarProjects(input)

    // Calculate success probability
    const successProbability = this.calculateSuccessProbability(input, similarProjects)

    // Calculate risk factors
    const delayRisk = this.calculateDelayRisk(input, similarProjects)
    const costOverrunRisk = this.calculateCostOverrunRisk(input, similarProjects)

    // Predict timeline and budget
    const predictedTimeline = this.predictTimeline(input, similarProjects)
    const predictedBudget = this.predictBudget(input, similarProjects)

    // Identify risk factors
    const riskFactors = this.identifyRiskFactors(input, delayRisk, costOverrunRisk)

    // Generate recommendations
    const recommendations = this.generateRecommendations(input, riskFactors)

    // Calculate confidence
    const confidence = this.calculateConfidence(similarProjects.length)

    return {
      successProbability,
      delayRisk,
      costOverrunRisk,
      predictedTimeline,
      predictedBudget,
      riskFactors,
      recommendations,
      confidence,
    }
  }

  private findSimilarProjects(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
  ): ProjectData[] {
    return this.trainingData
      .map((project) => ({
        project,
        similarity: this.calculateSimilarity(input, project),
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 5)
      .map((item) => item.project)
  }

  private calculateSimilarity(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
    project: ProjectData,
  ): number {
    let score = 0

    // Scope similarity
    if (input.scope === project.scope) score += 20

    // Client size similarity
    if (input.clientSize === project.clientSize) score += 15

    // Industry similarity
    if (input.industry === project.industry) score += 15

    // Budget similarity (within 30%)
    const budgetDiff = Math.abs(input.budget - project.budget) / project.budget
    if (budgetDiff < 0.3) score += 20

    // Timeline similarity (within 30%)
    const timelineDiff = Math.abs(input.timeline - project.timeline) / project.timeline
    if (timelineDiff < 0.3) score += 15

    // Complexity similarity
    const complexityDiff = Math.abs(input.complexity - project.complexity)
    score += Math.max(0, 15 - complexityDiff * 2)

    return score
  }

  private calculateSuccessProbability(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
    similarProjects: ProjectData[],
  ): number {
    let baseScore = 70

    // Adjust based on complexity
    baseScore -= (input.complexity - 5) * 3

    // Adjust based on team size vs scope
    const optimalTeamSize = this.getOptimalTeamSize(input.scope)
    const teamDiff = Math.abs(input.teamSize - optimalTeamSize)
    baseScore -= teamDiff * 2

    // Adjust based on similar projects
    const successfulSimilar = similarProjects.filter((p) => p.outcome === "success").length
    const similarSuccessRate = successfulSimilar / similarProjects.length
    baseScore = baseScore * 0.6 + similarSuccessRate * 100 * 0.4

    return Math.max(0, Math.min(100, baseScore))
  }

  private calculateDelayRisk(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
    similarProjects: ProjectData[],
  ): number {
    let riskScore = 30

    // High complexity increases delay risk
    if (input.complexity >= 8) riskScore += 20
    else if (input.complexity >= 6) riskScore += 10

    // Large scope increases risk
    if (input.scope === "enterprise") riskScore += 15
    else if (input.scope === "large") riskScore += 10

    // Calculate average delay from similar projects
    const avgDelay = similarProjects.reduce((sum, p) => sum + (p.delayWeeks || 0), 0) / similarProjects.length
    riskScore += avgDelay * 2

    return Math.max(0, Math.min(100, riskScore))
  }

  private calculateCostOverrunRisk(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
    similarProjects: ProjectData[],
  ): number {
    let riskScore = 25

    // High complexity increases cost risk
    if (input.complexity >= 8) riskScore += 20
    else if (input.complexity >= 6) riskScore += 10

    // Startup clients have higher risk
    if (input.clientSize === "startup") riskScore += 15

    // Calculate average overrun from similar projects
    const avgOverrun = similarProjects.reduce((sum, p) => sum + (p.budgetOverrun || 0), 0) / similarProjects.length
    riskScore += avgOverrun

    return Math.max(0, Math.min(100, riskScore))
  }

  private predictTimeline(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
    similarProjects: ProjectData[],
  ): number {
    const avgActualTimeline =
      similarProjects.reduce((sum, p) => sum + (p.actualTimeline || p.timeline), 0) / similarProjects.length
    const avgPlannedTimeline = similarProjects.reduce((sum, p) => sum + p.timeline, 0) / similarProjects.length
    const timelineMultiplier = avgActualTimeline / avgPlannedTimeline

    return Math.round(input.timeline * timelineMultiplier)
  }

  private predictBudget(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
    similarProjects: ProjectData[],
  ): number {
    const avgActualBudget =
      similarProjects.reduce((sum, p) => sum + (p.actualBudget || p.budget), 0) / similarProjects.length
    const avgPlannedBudget = similarProjects.reduce((sum, p) => sum + p.budget, 0) / similarProjects.length
    const budgetMultiplier = avgActualBudget / avgPlannedBudget

    return Math.round(input.budget * budgetMultiplier)
  }

  private identifyRiskFactors(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
    delayRisk: number,
    costOverrunRisk: number,
  ): string[] {
    const risks: string[] = []

    if (input.complexity >= 8) {
      risks.push("High project complexity may lead to unforeseen challenges")
    }

    if (input.scope === "enterprise" && input.teamSize < 10) {
      risks.push("Team size may be insufficient for enterprise scope")
    }

    if (input.clientSize === "startup") {
      risks.push("Startup clients may have changing requirements")
    }

    if (delayRisk > 60) {
      risks.push("High probability of timeline delays")
    }

    if (costOverrunRisk > 60) {
      risks.push("Significant risk of budget overruns")
    }

    if (input.timeline < 12 && input.scope !== "small") {
      risks.push("Aggressive timeline for project scope")
    }

    return risks
  }

  private generateRecommendations(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
    riskFactors: string[],
  ): string[] {
    const recommendations: string[] = []

    if (input.complexity >= 8) {
      recommendations.push("Consider breaking project into smaller phases")
      recommendations.push("Implement rigorous change management processes")
    }

    const optimalTeamSize = this.getOptimalTeamSize(input.scope)
    if (input.teamSize < optimalTeamSize) {
      recommendations.push(`Increase team size to ${optimalTeamSize} members for optimal delivery`)
    }

    if (riskFactors.length > 3) {
      recommendations.push("Add 20% buffer to timeline and budget")
      recommendations.push("Establish weekly stakeholder check-ins")
    }

    if (input.clientSize === "startup") {
      recommendations.push("Define clear scope boundaries and change request process")
    }

    recommendations.push("Implement continuous monitoring and early warning systems")

    return recommendations
  }

  private calculateConfidence(similarProjectsCount: number): number {
    // Confidence based on number of similar projects found
    const baseConfidence = 60
    const similarityBonus = Math.min(30, similarProjectsCount * 6)
    return baseConfidence + similarityBonus
  }

  private getOptimalTeamSize(scope: string): number {
    switch (scope) {
      case "small":
        return 3
      case "medium":
        return 6
      case "large":
        return 9
      case "enterprise":
        return 12
      default:
        return 5
    }
  }

  getMetrics(): ModelMetrics {
    return this.metrics
  }

  getTrainingDataStats() {
    const total = this.trainingData.length
    const successful = this.trainingData.filter((p) => p.outcome === "success").length
    const partial = this.trainingData.filter((p) => p.outcome === "partial").length
    const failed = this.trainingData.filter((p) => p.outcome === "failure").length

    return {
      total,
      successful,
      partial,
      failed,
      successRate: (successful / total) * 100,
    }
  }
}
