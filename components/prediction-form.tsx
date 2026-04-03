"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export function PredictionForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    projectName: "",
    budget: "",
    scope: "",
    clientSize: "",
    timeline: "",
    industry: "",
    teamSize: "",
    complexity: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to generate prediction")
      }

      const data = await response.json()

      // Store results in sessionStorage and navigate to results page
      sessionStorage.setItem("predictionResults", JSON.stringify(data))
      router.push("/results")
    } catch (error) {
      console.error("[v0] Prediction error:", error)
      alert("Failed to generate prediction. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold text-foreground">New Prediction</h1>
            </div>
            <Link href="/">
              <Button variant="ghost">Back to Home</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Project Outcome Prediction</h2>
            <p className="text-muted-foreground">
              Enter your project details to get AI-powered predictions and benchmarks
            </p>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Project Details</CardTitle>
              <CardDescription>Provide information about your consulting project</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="projectName" className="text-foreground">
                    Project Name
                  </Label>
                  <Input
                    id="projectName"
                    placeholder="e.g., ERP Implementation for TechCorp"
                    value={formData.projectName}
                    onChange={(e) => updateField("projectName", e.target.value)}
                    required
                    className="bg-background border-border text-foreground"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="budget" className="text-foreground">
                      Budget (USD)
                    </Label>
                    <Input
                      id="budget"
                      type="number"
                      placeholder="250000"
                      value={formData.budget}
                      onChange={(e) => updateField("budget", e.target.value)}
                      required
                      className="bg-background border-border text-foreground"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timeline" className="text-foreground">
                      Timeline (weeks)
                    </Label>
                    <Input
                      id="timeline"
                      type="number"
                      placeholder="26"
                      value={formData.timeline}
                      onChange={(e) => updateField("timeline", e.target.value)}
                      required
                      className="bg-background border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="scope" className="text-foreground">
                      Project Scope
                    </Label>
                    <Select value={formData.scope} onValueChange={(value) => updateField("scope", value)} required>
                      <SelectTrigger className="bg-background border-border text-foreground">
                        <SelectValue placeholder="Select scope" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                        <SelectItem value="enterprise">Enterprise</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="clientSize" className="text-foreground">
                      Client Size
                    </Label>
                    <Select
                      value={formData.clientSize}
                      onValueChange={(value) => updateField("clientSize", value)}
                      required
                    >
                      <SelectTrigger className="bg-background border-border text-foreground">
                        <SelectValue placeholder="Select client size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="startup">Startup</SelectItem>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                        <SelectItem value="enterprise">Enterprise</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry" className="text-foreground">
                    Industry
                  </Label>
                  <Select value={formData.industry} onValueChange={(value) => updateField("industry", value)} required>
                    <SelectTrigger className="bg-background border-border text-foreground">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Technology">Technology</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Healthcare">Healthcare</SelectItem>
                      <SelectItem value="Retail">Retail</SelectItem>
                      <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="Logistics">Logistics</SelectItem>
                      <SelectItem value="Insurance">Insurance</SelectItem>
                      <SelectItem value="Media">Media</SelectItem>
                      <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="teamSize" className="text-foreground">
                      Team Size
                    </Label>
                    <Input
                      id="teamSize"
                      type="number"
                      placeholder="8"
                      value={formData.teamSize}
                      onChange={(e) => updateField("teamSize", e.target.value)}
                      required
                      className="bg-background border-border text-foreground"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="complexity" className="text-foreground">
                      Complexity (1-10)
                    </Label>
                    <Input
                      id="complexity"
                      type="number"
                      min="1"
                      max="10"
                      placeholder="7"
                      value={formData.complexity}
                      onChange={(e) => updateField("complexity", e.target.value)}
                      required
                      className="bg-background border-border text-foreground"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Prediction...
                    </>
                  ) : (
                    "Generate Prediction"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
