"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import ReactMarkdown from "react-markdown"

export default function InsightsPage({ params }: { params: { programId: string } }) {
  const { programId } = params
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [insights, setInsights] = useState<string>("")
  const [programData, setProgramData] = useState<any>(null)
  const [error, setError] = useState<string>("")

  useEffect(() => {
    fetchProgramData()
  }, [programId])

  const fetchProgramData = async () => {
    try {
      // Fetch summary
      const summaryRes = await fetch(`/api/dashboard-summary/${programId}`)
      const summary = await summaryRes.json()

      // Fetch detailed data
      const detailsRes = await fetch(`/api/program-details/${programId}`)
      const details = await detailsRes.json()

      setProgramData({
        ...summary.program,
        outcomes: summary.key_metrics,
        placements: details.placements || [],
        skills: details.skills || [],
      })

      setLoading(false)
    } catch (error) {
      console.error("[v0] Error fetching program data:", error)
      setError("Failed to load program data")
      setLoading(false)
    }
  }

  const generateInsights = async () => {
    if (!programData) return

    setGenerating(true)
    setError("")
    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          programData: {
            name: programData.name,
            degree_level: programData.degree_level,
            field_of_study: programData.field_of_study,
            total_cost: programData.total_cost,
            institution_name: programData.institution_name,
          },
          outcomesData: programData.outcomes,
          placementsData: programData.placements,
          skillsData: programData.skills,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate insights")
      }

      const data = await response.json()
      setInsights(data.insights)
    } catch (error) {
      console.error("[v0] Error generating insights:", error)
      setError("Failed to generate insights. Please try again.")
    } finally {
      setGenerating(false)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="mb-8 h-12 w-96" />
        <div className="space-y-6">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4">
            <Link href="/dashboard">
              <svg
                className="mr-2 h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back to Dashboard
            </Link>
          </Button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="mb-2 text-4xl font-bold">AI-Powered Insights</h1>
              <p className="text-lg text-muted-foreground">{programData?.name}</p>
              <p className="text-sm text-muted-foreground">{programData?.institution_name}</p>
            </div>
            <Badge variant="outline" className="text-lg">
              {programData?.degree_level}
            </Badge>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <Card className="mb-8 border-destructive/50 bg-destructive/5">
            <CardContent className="pt-6">
              <p className="text-sm text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Generate Insights Button */}
        {!insights && (
          <Card className="mb-8 border-l-4 border-l-primary bg-gradient-to-r from-primary/5 via-transparent to-accent/5 shadow-md hover:shadow-lg transition-all duration-300">
            <CardContent className="py-12 px-8 text-center">
              <div className="mb-6 flex justify-center">
                <div className="rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 p-5 shadow-sm">
                  <svg
                    className="h-12 w-12 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2L15.09 8.26H22L17.55 12.5L19.64 18.74L12 14.49L4.36 18.74L6.45 12.5L2 8.26H8.91L12 2Z" />
                  </svg>
                </div>
              </div>
              <h2 className="mb-3 text-3xl font-bold text-foreground text-balance">Generate Comprehensive Insights</h2>
              <p className="mb-8 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Our AI agent will analyze career outcomes, ROI, and provide personalized recommendations tailored to
                this program
              </p>
              <Button
                size="lg"
                onClick={generateInsights}
                disabled={generating}
                className="px-8 py-6 text-base font-semibold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
              >
                {generating ? (
                  <>
                    <svg
                      className="mr-2 h-5 w-5 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    Generating Insights...
                  </>
                ) : (
                  <>
                    <svg
                      className="mr-2 h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2L15.09 8.26H22L17.55 12.5L19.64 18.74L12 14.49L4.36 18.74L6.45 12.5L2 8.26H8.91L12 2Z" />
                    </svg>
                    Generate AI Insights
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Insights Display */}
        {insights && (
          <div className="animate-fade-in space-y-6">
            <Card className="border-border bg-card shadow-md">
              <CardHeader className="border-b border-border bg-card/50 rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/10 p-2">
                    <svg
                      className="h-5 w-5 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="17" x2="12" y2="3" />
                      <path d="M5 12l14 0" />
                    </svg>
                  </div>
                  <CardTitle className="text-2xl">AI Analysis & Recommendations</CardTitle>
                </div>
                <CardDescription className="mt-2">
                  Comprehensive insights generated by our AI agent based on career outcome data
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <ReactMarkdown>{insights}</ReactMarkdown>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-success/20 bg-success/5 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-success/10 p-2">
                      <svg
                        className="h-5 w-5 text-success"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    </div>
                    <CardTitle className="text-base">Employment Rate</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-success">{programData?.outcomes.employment_rate}%</div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-primary/5 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <svg
                        className="h-5 w-5 text-primary"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9.83 12H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h9.17" />
                        <line x1="21.17" y1="12" x2="12" y2="12" />
                        <polyline points="12 6 9 12 12 18" />
                      </svg>
                    </div>
                    <CardTitle className="text-base">Avg Starting Salary</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-primary">
                    {formatCurrency(programData?.outcomes.avg_starting_salary)}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-accent/20 bg-accent/5 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-accent/10 p-2">
                      <svg
                        className="h-5 w-5 text-accent"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12" y2="12" />
                        <line x1="8" y1="12" x2="12" y2="12" />
                        <line x1="16" y1="12" x2="12" y2="12" />
                      </svg>
                    </div>
                    <CardTitle className="text-base">Time to Job</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-accent">
                    {programData?.outcomes.avg_time_to_employment} days
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Button size="lg" onClick={generateInsights} disabled={generating} className="px-6">
                <svg
                  className="mr-2 h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="17" x2="12" y2="3" />
                  <path d="M5 12l14 0" />
                </svg>
                Regenerate Insights
              </Button>
              <Button asChild size="lg" variant="outline" className="px-6 bg-transparent">
                <Link href="/compare">Compare Programs</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
