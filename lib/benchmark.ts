import type { ProjectData, BenchmarkData } from "./types"

export class BenchmarkService {
  private historicalData: ProjectData[]

  constructor(historicalData: ProjectData[]) {
    this.historicalData = historicalData
  }

  getBenchmarks(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
  ): BenchmarkData {
    const industryProjects = this.historicalData.filter((p) => p.industry === input.industry)

    const similarProjects = this.historicalData.filter(
      (p) => p.scope === input.scope && p.clientSize === input.clientSize,
    )

    return {
      industryAverage: this.calculateIndustryAverage(industryProjects),
      similarProjects: this.calculateSimilarProjectsStats(similarProjects),
      percentile: this.calculatePercentile(input),
    }
  }

  private calculateIndustryAverage(projects: ProjectData[]) {
    if (projects.length === 0) {
      return {
        successRate: 0,
        avgDelay: 0,
        avgOverrun: 0,
        avgTimeline: 0,
        avgBudget: 0,
      }
    }

    const successCount = projects.filter((p) => p.outcome === "success").length
    const avgDelay = projects.reduce((sum, p) => sum + (p.delayWeeks || 0), 0) / projects.length
    const avgOverrun = projects.reduce((sum, p) => sum + (p.budgetOverrun || 0), 0) / projects.length
    const avgTimeline = projects.reduce((sum, p) => sum + (p.actualTimeline || p.timeline), 0) / projects.length
    const avgBudget = projects.reduce((sum, p) => sum + (p.actualBudget || p.budget), 0) / projects.length

    return {
      successRate: (successCount / projects.length) * 100,
      avgDelay,
      avgOverrun,
      avgTimeline,
      avgBudget,
    }
  }

  private calculateSimilarProjectsStats(projects: ProjectData[]) {
    if (projects.length === 0) {
      return {
        count: 0,
        avgSuccessRate: 0,
        avgTimeline: 0,
        avgBudget: 0,
      }
    }

    const successCount = projects.filter((p) => p.outcome === "success").length
    const avgTimeline = projects.reduce((sum, p) => sum + (p.actualTimeline || p.timeline), 0) / projects.length
    const avgBudget = projects.reduce((sum, p) => sum + (p.actualBudget || p.budget), 0) / projects.length

    return {
      count: projects.length,
      avgSuccessRate: (successCount / projects.length) * 100,
      avgTimeline,
      avgBudget,
    }
  }

  private calculatePercentile(
    input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">,
  ) {
    const allBudgets = this.historicalData.map((p) => p.budget).sort((a, b) => a - b)
    const allTimelines = this.historicalData.map((p) => p.timeline).sort((a, b) => a - b)
    const allComplexities = this.historicalData.map((p) => p.complexity).sort((a, b) => a - b)

    return {
      budget: this.getPercentile(allBudgets, input.budget),
      timeline: this.getPercentile(allTimelines, input.timeline),
      complexity: this.getPercentile(allComplexities, input.complexity),
    }
  }

  private getPercentile(sortedArray: number[], value: number): number {
    const index = sortedArray.findIndex((v) => v >= value)
    if (index === -1) return 100
    return (index / sortedArray.length) * 100
  }
}
