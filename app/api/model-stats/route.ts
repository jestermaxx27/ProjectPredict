import { NextResponse } from "next/server"
import { ProjectPredictionModel } from "@/lib/ml-model"
import { historicalProjects } from "@/lib/sample-data"

export async function GET() {
  try {
    const model = new ProjectPredictionModel(historicalProjects)
    const metrics = model.getMetrics()
    const stats = model.getTrainingDataStats()

    return NextResponse.json({
      metrics,
      stats,
    })
  } catch (error) {
    console.error("[v0] Model stats API error:", error)
    return NextResponse.json({ error: "Failed to fetch model stats" }, { status: 500 })
  }
}
