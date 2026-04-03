import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, AlertTriangle, Target } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold text-foreground">ProjectPredict</h1>
            </div>
            <nav className="flex gap-4">
              <Link href="/predict">
                <Button variant="ghost">New Prediction</Button>
              </Link>
              <Link href="/train">
                <Button variant="ghost">Model Training</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">
            AI-Powered Project Outcome Prediction
          </h2>
          <p className="text-lg text-muted-foreground text-balance">
            Leverage machine learning to predict project success, identify risks, and benchmark against industry
            standards
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-card border-border">
            <CardHeader>
              <Target className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-foreground">Success Prediction</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Predict likelihood of project success based on historical data and key parameters
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <AlertTriangle className="h-8 w-8 text-chart-4 mb-2" />
              <CardTitle className="text-foreground">Risk Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Identify potential delays and cost overruns before they happen</CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-chart-2 mb-2" />
              <CardTitle className="text-foreground">Benchmarking</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Compare your project against industry standards and similar projects</CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-chart-3 mb-2" />
              <CardTitle className="text-foreground">ML Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Get actionable recommendations powered by machine learning models</CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center gap-4">
          <Link href="/predict">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Start New Prediction
            </Button>
          </Link>
          <Link href="/train">
            <Button size="lg" variant="outline">
              View Model Training
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
