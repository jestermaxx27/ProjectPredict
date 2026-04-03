"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ProjectPredictionModel } from "@/lib/ml-model"
import { historicalProjects } from "@/lib/sample-data"
import { Brain, Database, TrendingUp, CheckCircle2, AlertCircle, Activity } from "lucide-react"
import Link from "next/link"
import type { ModelMetrics } from "@/lib/types"

export function ModelTrainingDashboard() {
  const [model, setModel] = useState<ProjectPredictionModel | null>(null)
  const [metrics, setMetrics] = useState<ModelMetrics | null>(null)
  const [trainingStats, setTrainingStats] = useState<any>(null)
  const [isTraining, setIsTraining] = useState(false)
  const [trainingProgress, setTrainingProgress] = useState(0)

  useEffect(() => {
    // Initialize model on mount
    trainModel()
  }, [])

  const trainModel = () => {
    setIsTraining(true)
    setTrainingProgress(0)

    // Simulate training progress
    const interval = setInterval(() => {
      setTrainingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Train model after animation
    setTimeout(() => {
      const newModel = new ProjectPredictionModel(historicalProjects)
      setModel(newModel)
      setMetrics(newModel.getMetrics())
      setTrainingStats(newModel.getTrainingDataStats())
      setIsTraining(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold text-foreground">Model Training</h1>
            </div>
            <Link href="/">
              <Button variant="ghost">Back to Home</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">ML Model Training Dashboard</h2>
            <p className="text-muted-foreground">Monitor model performance, training data, and prediction accuracy</p>
          </div>

          {isTraining && (
            <Card className="mb-6 bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Activity className="h-5 w-5 animate-pulse text-primary" />
                  Training Model...
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={trainingProgress} className="h-2" />
                <p className="text-sm text-muted-foreground mt-2">Processing historical project data</p>
              </CardContent>
            </Card>
          )}

          {metrics && trainingStats && (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-muted-foreground">Model Accuracy</CardDescription>
                    <CardTitle className="text-3xl font-bold text-foreground">
                      {(metrics.accuracy * 100).toFixed(1)}%
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-chart-2" />
                      <span className="text-sm text-muted-foreground">High confidence</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-muted-foreground">Training Data</CardDescription>
                    <CardTitle className="text-3xl font-bold text-foreground">{metrics.trainedOn}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Database className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Historical projects</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-muted-foreground">F1 Score</CardDescription>
                    <CardTitle className="text-3xl font-bold text-foreground">
                      {(metrics.f1Score * 100).toFixed(1)}%
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-chart-3" />
                      <span className="text-sm text-muted-foreground">Balanced performance</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-muted-foreground">Success Rate</CardDescription>
                    <CardTitle className="text-3xl font-bold text-foreground">
                      {trainingStats.successRate.toFixed(1)}%
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-chart-4" />
                      <span className="text-sm text-muted-foreground">In training data</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Model Performance Metrics</CardTitle>
                    <CardDescription>Detailed evaluation of prediction accuracy</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Precision</span>
                        <span className="text-sm font-semibold text-foreground">
                          {(metrics.precision * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={metrics.precision * 100} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Recall</span>
                        <span className="text-sm font-semibold text-foreground">
                          {(metrics.recall * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={metrics.recall * 100} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Accuracy</span>
                        <span className="text-sm font-semibold text-foreground">
                          {(metrics.accuracy * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={metrics.accuracy * 100} className="h-2" />
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        Last updated: {metrics.lastUpdated.toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Training Data Distribution</CardTitle>
                    <CardDescription>Breakdown of project outcomes in training set</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-chart-2" />
                        <span className="text-sm font-medium text-foreground">Successful Projects</span>
                      </div>
                      <Badge variant="secondary" className="bg-chart-2/20 text-chart-2 border-chart-2/30">
                        {trainingStats.successful}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="h-5 w-5 text-chart-4" />
                        <span className="text-sm font-medium text-foreground">Partial Success</span>
                      </div>
                      <Badge variant="secondary" className="bg-chart-4/20 text-chart-4 border-chart-4/30">
                        {trainingStats.partial}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="h-5 w-5 text-destructive" />
                        <span className="text-sm font-medium text-foreground">Failed Projects</span>
                      </div>
                      <Badge variant="secondary" className="bg-destructive/20 text-destructive border-destructive/30">
                        {trainingStats.failed}
                      </Badge>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-xs text-muted-foreground">Total: {trainingStats.total} projects analyzed</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Model Information</CardTitle>
                  <CardDescription>Technical details about the prediction model</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-foreground">Algorithm</h4>
                      <p className="text-sm text-muted-foreground">
                        Weighted scoring with similarity-based pattern matching
                      </p>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-foreground">Features</h4>
                      <p className="text-sm text-muted-foreground">
                        Budget, scope, client size, timeline, industry, team size, complexity
                      </p>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-foreground">Prediction Outputs</h4>
                      <p className="text-sm text-muted-foreground">
                        Success probability, delay risk, cost overrun risk, recommendations
                      </p>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-foreground">Confidence Level</h4>
                      <p className="text-sm text-muted-foreground">
                        Based on similarity to historical projects (60-90% range)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-8 flex justify-center gap-4">
                <Button onClick={trainModel} disabled={isTraining} variant="outline">
                  Retrain Model
                </Button>
                <Link href="/predict">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Start Making Predictions
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
