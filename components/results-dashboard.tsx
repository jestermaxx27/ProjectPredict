"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  Clock,
  Target,
  BarChart3,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"
import type { PredictionResult, BenchmarkData, ProjectData } from "@/lib/types"
import { PredictionChart } from "./prediction-chart"

interface ResultsData {
  prediction: PredictionResult
  benchmarks: BenchmarkData
  input: Omit<ProjectData, "id" | "outcome" | "actualBudget" | "actualTimeline" | "delayWeeks" | "budgetOverrun">
}

export function ResultsDashboard() {
  const router = useRouter()
  const [results, setResults] = useState<ResultsData | null>(null)

  useEffect(() => {
    const storedResults = sessionStorage.getItem("predictionResults")
    if (!storedResults) {
      router.push("/predict")
      return
    }

    setResults(JSON.parse(storedResults))
  }, [router])

  if (!results) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading results...</p>
      </div>
    )
  }

  const { prediction, benchmarks, input } = results

  const getRiskColor = (risk: number) => {
    if (risk < 30) return "text-chart-2"
    if (risk < 60) return "text-chart-4"
    return "text-destructive"
  }

  const getRiskBadge = (risk: number) => {
    if (risk < 30) return { label: "Low Risk", variant: "secondary" as const, className: "bg-chart-2/20 text-chart-2" }
    if (risk < 60)
      return { label: "Medium Risk", variant: "secondary" as const, className: "bg-chart-4/20 text-chart-4" }
    return { label: "High Risk", variant: "destructive" as const, className: "" }
  }

  const getSuccessBadge = (probability: number) => {
    if (probability >= 70)
      return { label: "High Probability", variant: "secondary" as const, className: "bg-chart-2/20 text-chart-2" }
    if (probability >= 50)
      return { label: "Moderate Probability", variant: "secondary" as const, className: "bg-chart-4/20 text-chart-4" }
    return { label: "Low Probability", variant: "destructive" as const, className: "" }
  }

  const successBadge = getSuccessBadge(prediction.successProbability)
  const delayBadge = getRiskBadge(prediction.delayRisk)
  const costBadge = getRiskBadge(prediction.costOverrunRisk)

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold text-foreground">Prediction Results</h1>
            </div>
            <div className="flex gap-2">
              <Link href="/predict">
                <Button variant="ghost">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  New Prediction
                </Button>
              </Link>
              <Link href="/">
                <Button variant="ghost">Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">{input.projectName}</h2>
            <p className="text-muted-foreground">
              {input.industry} • {input.scope} scope • ${input.budget.toLocaleString()} budget • {input.timeline} weeks
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription className="text-muted-foreground">Success Probability</CardDescription>
                  <Target className="h-5 w-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-foreground">
                      {prediction.successProbability.toFixed(0)}%
                    </span>
                    <Badge variant={successBadge.variant} className={successBadge.className}>
                      {successBadge.label}
                    </Badge>
                  </div>
                  <Progress value={prediction.successProbability} className="h-2" />
                  <p className="text-xs text-muted-foreground">Confidence: {prediction.confidence}%</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription className="text-muted-foreground">Delay Risk</CardDescription>
                  <Clock className="h-5 w-5 text-chart-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-end gap-2">
                    <span className={`text-4xl font-bold ${getRiskColor(prediction.delayRisk)}`}>
                      {prediction.delayRisk.toFixed(0)}%
                    </span>
                    <Badge variant={delayBadge.variant} className={delayBadge.className}>
                      {delayBadge.label}
                    </Badge>
                  </div>
                  <Progress value={prediction.delayRisk} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    Predicted: {prediction.predictedTimeline} weeks (+
                    {prediction.predictedTimeline - input.timeline} weeks)
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription className="text-muted-foreground">Cost Overrun Risk</CardDescription>
                  <DollarSign className="h-5 w-5 text-chart-3" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-end gap-2">
                    <span className={`text-4xl font-bold ${getRiskColor(prediction.costOverrunRisk)}`}>
                      {prediction.costOverrunRisk.toFixed(0)}%
                    </span>
                    <Badge variant={costBadge.variant} className={costBadge.className}>
                      {costBadge.label}
                    </Badge>
                  </div>
                  <Progress value={prediction.costOverrunRisk} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    Predicted: ${prediction.predictedBudget.toLocaleString()} (+
                    {(((prediction.predictedBudget - input.budget) / input.budget) * 100).toFixed(1)}%)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mb-8">
            <PredictionChart
              data={{
                successProbability: prediction.successProbability,
                delayRisk: prediction.delayRisk,
                costOverrunRisk: prediction.costOverrunRisk,
              }}
              benchmarks={{
                industrySuccessRate: benchmarks.industryAverage.successRate,
                similarSuccessRate: benchmarks.similarProjects.avgSuccessRate,
              }}
            />
          </div>

          {/* Risk Factors */}
          {prediction.riskFactors.length > 0 && (
            <Card className="mb-8 bg-card border-border">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-chart-4" />
                  <CardTitle className="text-foreground">Risk Factors</CardTitle>
                </div>
                <CardDescription>Potential challenges identified for this project</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {prediction.riskFactors.map((risk, index) => (
                    <Alert key={index} className="bg-muted/50 border-border">
                      <AlertTriangle className="h-4 w-4 text-chart-4" />
                      <AlertDescription className="text-foreground">{risk}</AlertDescription>
                    </Alert>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recommendations */}
          <Card className="mb-8 bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-chart-2" />
                <CardTitle className="text-foreground">Recommendations</CardTitle>
              </div>
              <CardDescription>AI-powered suggestions to improve project outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {prediction.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <CheckCircle2 className="h-5 w-5 text-chart-2 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-foreground">{recommendation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Benchmarking */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Industry Benchmarks</CardTitle>
                <CardDescription>{input.industry} sector averages</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Success Rate</span>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-foreground">
                      {benchmarks.industryAverage.successRate.toFixed(1)}%
                    </span>
                    {prediction.successProbability > benchmarks.industryAverage.successRate ? (
                      <TrendingUp className="h-4 w-4 text-chart-2" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Avg. Timeline</span>
                  <span className="text-lg font-semibold text-foreground">
                    {benchmarks.industryAverage.avgTimeline.toFixed(0)} weeks
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Avg. Budget</span>
                  <span className="text-lg font-semibold text-foreground">
                    ${benchmarks.industryAverage.avgBudget.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Avg. Delay</span>
                  <span className="text-lg font-semibold text-foreground">
                    {benchmarks.industryAverage.avgDelay.toFixed(1)} weeks
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Avg. Overrun</span>
                  <span className="text-lg font-semibold text-foreground">
                    {benchmarks.industryAverage.avgOverrun.toFixed(1)}%
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Similar Projects</CardTitle>
                <CardDescription>
                  {input.scope} scope • {input.clientSize} clients
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Projects Found</span>
                  <span className="text-lg font-semibold text-foreground">{benchmarks.similarProjects.count}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Success Rate</span>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-foreground">
                      {benchmarks.similarProjects.avgSuccessRate.toFixed(1)}%
                    </span>
                    {prediction.successProbability > benchmarks.similarProjects.avgSuccessRate ? (
                      <TrendingUp className="h-4 w-4 text-chart-2" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Avg. Timeline</span>
                  <span className="text-lg font-semibold text-foreground">
                    {benchmarks.similarProjects.avgTimeline.toFixed(0)} weeks
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Avg. Budget</span>
                  <span className="text-lg font-semibold text-foreground">
                    ${benchmarks.similarProjects.avgBudget.toLocaleString()}
                  </span>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Your Project Percentile</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Budget</span>
                      <span className="text-foreground">{benchmarks.percentile.budget.toFixed(0)}th percentile</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Timeline</span>
                      <span className="text-foreground">{benchmarks.percentile.timeline.toFixed(0)}th percentile</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Complexity</span>
                      <span className="text-foreground">
                        {benchmarks.percentile.complexity.toFixed(0)}th percentile
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
