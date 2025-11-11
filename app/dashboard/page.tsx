"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface Institution {
  id: number
  name: string
  location: string
  type: string
  ranking: number
}

interface Program {
  id: number
  name: string
  degree_level: string
  field_of_study: string
  duration_years: number
  total_cost: number
  institution_name: string
}

interface DashboardSummary {
  program: {
    name: string
    degree_level: string
    field_of_study: string
    total_cost: number
    institution_name: string
  }
  key_metrics: {
    employment_rate: number
    avg_starting_salary: number
    median_salary: number
    avg_time_to_employment: number
    employed_in_field_rate: number
    top_employers_count: number
    support_services_count: number
  }
}

export default function DashboardPage() {
  const [institutions, setInstitutions] = useState<Institution[]>([])
  const [programs, setPrograms] = useState<Program[]>([])
  const [selectedInstitution, setSelectedInstitution] = useState<string>("")
  const [selectedProgram, setSelectedProgram] = useState<string>("")
  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [summaryLoading, setSummaryLoading] = useState(false)

  // Fetch institutions on mount
  useEffect(() => {
    fetchInstitutions()
  }, [])

  // Fetch programs when institution changes
  useEffect(() => {
    if (selectedInstitution) {
      fetchPrograms(Number.parseInt(selectedInstitution))
    } else {
      setPrograms([])
      setSelectedProgram("")
    }
  }, [selectedInstitution])

  // Fetch summary when program changes
  useEffect(() => {
    if (selectedProgram) {
      fetchSummary(Number.parseInt(selectedProgram))
    } else {
      setSummary(null)
    }
  }, [selectedProgram])

  const fetchInstitutions = async () => {
    try {
      console.log("[v0] Fetching institutions...")
      const response = await fetch("/api/institutions")

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("[v0] Institutions data:", data)

      if (data && Array.isArray(data.institutions)) {
        setInstitutions(data.institutions)
      } else {
        console.error("[v0] Invalid institutions data format:", data)
        setInstitutions([])
      }
    } catch (error) {
      console.error("[v0] Error fetching institutions:", error)
      setInstitutions([])
    } finally {
      setLoading(false)
    }
  }

  const fetchPrograms = async (institutionId: number) => {
    try {
      console.log("[v0] Fetching programs for institution:", institutionId)
      const response = await fetch(`/api/programs?institution_id=${institutionId}`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("[v0] Programs data:", data)

      if (data && Array.isArray(data.programs)) {
        setPrograms(data.programs)
      } else {
        console.error("[v0] Invalid programs data format:", data)
        setPrograms([])
      }
    } catch (error) {
      console.error("[v0] Error fetching programs:", error)
      setPrograms([])
    }
  }

  const fetchSummary = async (programId: number) => {
    setSummaryLoading(true)
    try {
      console.log("[v0] Fetching summary for program:", programId)
      const response = await fetch(`/api/dashboard-summary/${programId}`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("[v0] Summary data:", data)

      if (data && data.program && data.key_metrics) {
        setSummary(data)
      } else {
        console.error("[v0] Invalid summary data format:", data)
        setSummary(null)
      }
    } catch (error) {
      console.error("[v0] Error fetching summary:", error)
      setSummary(null)
    } finally {
      setSummaryLoading(false)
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

  const getRiskColor = (rate: number) => {
    if (rate >= 90) return "text-success"
    if (rate >= 80) return "text-warning"
    return "text-destructive"
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="mb-8 h-12 w-64" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold">Career Insights Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Explore comprehensive career outcomes and make informed decisions
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8 border-border bg-card">
          <CardHeader>
            <CardTitle>Select Program</CardTitle>
            <CardDescription>Choose an institution and program to view detailed insights</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 pb-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Institution</label>
                <div className="relative z-20">
                  <Select value={selectedInstitution} onValueChange={setSelectedInstitution}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an institution" />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {institutions && institutions.length > 0 ? (
                        institutions.map((inst) => (
                          <SelectItem key={inst.id} value={inst.id.toString()}>
                            {inst.name} - {inst.location}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="no-data" disabled>
                          No institutions available
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Program</label>
                <div className="relative z-10">
                  <Select value={selectedProgram} onValueChange={setSelectedProgram} disabled={!selectedInstitution}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a program" />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {programs && programs.length > 0 ? (
                        programs.map((prog) => (
                          <SelectItem key={prog.id} value={prog.id.toString()}>
                            {prog.name} ({prog.degree_level})
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="no-data" disabled>
                          {selectedInstitution ? "No programs available" : "Select an institution first"}
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {programs.length > 0 && (
              <div className="mt-6 space-y-3">
                <p className="text-sm font-medium text-muted-foreground">Available Programs:</p>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {programs.map((prog) => (
                    <button
                      key={prog.id}
                      onClick={() => setSelectedProgram(prog.id.toString())}
                      className={`rounded-lg border-2 p-4 text-left transition-all ${
                        selectedProgram === prog.id.toString()
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="font-semibold text-sm line-clamp-2">{prog.name}</div>
                      <div className="mt-1 text-xs text-muted-foreground flex items-center gap-2">
                        <span>{prog.degree_level}</span>
                        <span>•</span>
                        <span>{prog.field_of_study}</span>
                      </div>
                      <div className="mt-2 text-xs font-medium text-primary">{formatCurrency(prog.total_cost)}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Summary Dashboard */}
        {summaryLoading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-48" />
            ))}
          </div>
        )}

        {summary && !summaryLoading && (
          <div className="animate-fade-in space-y-6">
            {/* Program Info */}
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{summary.program.name}</CardTitle>
                    <CardDescription className="mt-2 text-base">
                      {summary.program.degree_level} • {summary.program.field_of_study}
                    </CardDescription>
                    <div className="mt-2 flex items-center gap-2">
                      <svg
                        className="h-4 w-4 text-muted-foreground"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                      <span className="text-sm text-muted-foreground">{summary.program.institution_name}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-lg">
                    {formatCurrency(summary.program.total_cost)}
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Key Metrics Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Employment Rate */}
              <Card className="metric-card border-border bg-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Employment Rate</CardTitle>
                    <svg
                      className="h-5 w-5 text-success"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${getRiskColor(summary.key_metrics.employment_rate)}`}>
                    {summary.key_metrics.employment_rate}%
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {summary.key_metrics.employment_rate >= 90
                      ? "Excellent"
                      : summary.key_metrics.employment_rate >= 80
                        ? "Good"
                        : "Fair"}{" "}
                    placement rate
                  </p>
                </CardContent>
              </Card>

              {/* Average Starting Salary */}
              <Card className="metric-card border-border bg-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Avg Starting Salary</CardTitle>
                    <svg
                      className="h-5 w-5 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="1" x2="12" y2="23"></line>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">
                    {formatCurrency(summary.key_metrics.avg_starting_salary)}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Median: {formatCurrency(summary.key_metrics.median_salary)}
                  </p>
                </CardContent>
              </Card>

              {/* Time to Employment */}
              <Card className="metric-card border-border bg-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Time to Employment</CardTitle>
                    <svg
                      className="h-5 w-5 text-accent"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 8 12 12 15 15"></polyline>
                    </svg>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">
                    {summary.key_metrics.avg_time_to_employment} days
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Average time to first job</p>
                </CardContent>
              </Card>

              {/* Employed in Field */}
              <Card className="metric-card border-border bg-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Employed in Field</CardTitle>
                    <svg
                      className="h-5 w-5 text-info"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="1" y="4" width="22" height="16"></rect>
                      <line x1="1" y1="10" x2="23" y2="10"></line>
                      <polyline points="12 4 12 14 15 11"></polyline>
                    </svg>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-info">{summary.key_metrics.employed_in_field_rate}%</div>
                  <p className="mt-2 text-sm text-muted-foreground">Working in their field of study</p>
                </CardContent>
              </Card>

              {/* Top Employers */}
              <Card className="metric-card border-border bg-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Top Employers</CardTitle>
                    <svg
                      className="h-5 w-5 text-warning"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-warning">{summary.key_metrics.top_employers_count}</div>
                  <p className="mt-2 text-sm text-muted-foreground">Companies hiring graduates</p>
                </CardContent>
              </Card>

              {/* Support Services */}
              <Card className="metric-card border-border bg-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Support Services</CardTitle>
                    <svg
                      className="h-5 w-5 text-success"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="13 2 3 14 12 14 12 22 21 14 12 14"></polygon>
                    </svg>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-success">{summary.key_metrics.support_services_count}</div>
                  <p className="mt-2 text-sm text-muted-foreground">Career support programs</p>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href={`/insights/${selectedProgram}`}>
                  <svg
                    className="mr-2 h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="13 2 3 14 12 14 12 22 21 14 12 14"></polygon>
                  </svg>
                  Get AI Insights
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={`/details/${selectedProgram}`}>View Full Details</Link>
              </Button>
              {/* Chat with AI Agent */}
              <Button asChild size="lg" variant="secondary">
                <Link href={selectedProgram ? `/ai-chat?programId=${selectedProgram}` : "/ai-chat"}>
                  <svg
                    className="mr-2 h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="13 2 3 14 12 14 12 22 21 14 12 14"></polygon>
                  </svg>
                  Chat with AI Agent
                </Link>
              </Button>
            </div>
          </div>
        )}

        {!summary && !summaryLoading && selectedProgram && (
          <Card className="border-border bg-card">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No data available for this program</p>
            </CardContent>
          </Card>
        )}

        {!selectedProgram && !summaryLoading && (
          <Card className="border-border bg-card">
            <CardContent className="py-12 text-center">
              <svg
                className="mx-auto mb-4 h-12 w-12 text-muted-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 8 12 12 15 15"></polyline>
              </svg>
              <p className="text-lg text-muted-foreground">Select an institution and program to view career insights</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
