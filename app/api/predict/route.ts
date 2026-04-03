import { type NextRequest, NextResponse } from "next/server"
import { ProjectPredictionModel } from "@/lib/ml-model"
import { BenchmarkService } from "@/lib/benchmark"
import { historicalProjects } from "@/lib/sample-data"
import type { ProjectData } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const { projectName, budget, scope, clientSize, timeline, industry, teamSize, complexity } = body

    if (!projectName || !budget || !scope || !clientSize || !timeline || !industry || !teamSize || !complexity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create input object
    const input: Omit<
      ProjectData,
      "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun"
    > = {
      projectName,
      budget: Number(budget),
      scope,
      clientSize,
      timeline: Number(timeline),
      industry,
      teamSize: Number(teamSize),
      complexity: Number(complexity),
    }

    // Initialize model and benchmark service
    const model = new ProjectPredictionModel(historicalProjects)
    const benchmarkService = new BenchmarkService(historicalProjects)

    // Get predictions
    const prediction = model.predict(input)

    // Get benchmarks
    const benchmarks = benchmarkService.getBenchmarks(input)

    // Return combined results
    return NextResponse.json({
      prediction,
      benchmarks,
      input,
    })
  } catch (error) {
    console.error("[v0] Prediction API error:", error)
    return NextResponse.json({ error: "Failed to generate prediction" }, { status: 500 })
  }
}
