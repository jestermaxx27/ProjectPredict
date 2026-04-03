export interface ProjectData {
  id: string
  projectName: string
  budget: number
  scope: "small" | "medium" | "large" | "enterprise"
  clientSize: "startup" | "small" | "medium" | "large" | "enterprise"
  timeline: number // in weeks
  industry: string
  teamSize: number
  complexity: number // 1-10 scale
  outcome: "success" | "partial" | "failure"
  actualBudget?: number
  actualTimeline?: number
  delayWeeks?: number
  budgetOverrun?: number
}

export interface PredictionResult {
  successProbability: number
  delayRisk: number
  costOverrunRisk: number
  predictedTimeline: number
  predictedBudget: number
  riskFactors: string[]
  recommendations: string[]
  confidence: number
}

export interface BenchmarkData {
  industryAverage: {
    successRate: number
    avgDelay: number
    avgOverrun: number
    avgTimeline: number
    avgBudget: number
  }
  similarProjects: {
    count: number
    avgSuccessRate: number
    avgTimeline: number
    avgBudget: number
  }
  percentile: {
    budget: number
    timeline: number
    complexity: number
  }
}

export interface ModelMetrics {
  accuracy: number
  precision: number
  recall: number
  f1Score: number
  trainedOn: number
  lastUpdated: Date
}
