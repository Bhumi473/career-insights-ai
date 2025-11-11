"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function ProgramDetailsPage({ params }: { params: { programId: string } }) {
  const { programId } = params
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState<any>(null)
  const [details, setDetails] = useState<any>(null)

  useEffect(() => {
    fetchData()
  }, [programId])

  const fetchData = async () => {
    try {
      console.log("[v0] Fetching data for programId:", programId)

      const [summaryRes, detailsRes] = await Promise.all([
        fetch(`/api/dashboard-summary/${programId}`),
        fetch(`/api/program-details/${programId}`),
      ])

      console.log("[v0] Summary response status:", summaryRes.status)
      console.log("[v0] Details response status:", detailsRes.status)

      const summaryData = await summaryRes.json()
      const detailsData = await detailsRes.json()

      console.log("[v0] Summary data:", summaryData)
      console.log("[v0] Details data:", detailsData)

      setSummary(summaryData)
      setDetails(detailsData)
      setLoading(false)
    } catch (error) {
      console.error("[v0] Error fetching data:", error)
      setLoading(false)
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
          <Skeleton className="h-96" />
        </div>
      </div>
    )
  }

  if (!summary || !details) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/dashboard">
            {/* <ArrowLeft className="mr-2 h-4 w-4" /> */}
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
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Program Details Not Available</CardTitle>
            <CardDescription>
              We couldn't find detailed information for this program. Please try another program or contact support.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4">
            <Link href="/dashboard">
              {/* <ArrowLeft className="mr-2 h-4 w-4" /> */}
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
              <h1 className="mb-2 text-4xl font-bold">{summary?.program.name}</h1>
              <p className="text-lg text-muted-foreground">{summary?.program.institution_name}</p>
              <div className="mt-2 flex items-center gap-4">
                <Badge variant="outline">{summary?.program.degree_level}</Badge>
                <Badge variant="outline">{summary?.program.field_of_study}</Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Total Investment</div>
              <div className="text-3xl font-bold">{formatCurrency(summary?.program.total_cost)}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="outcomes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="outcomes">Career Outcomes</TabsTrigger>
            <TabsTrigger value="placements">Job Placements</TabsTrigger>
            <TabsTrigger value="skills">Skills & Competencies</TabsTrigger>
          </TabsList>

          {/* Career Outcomes Tab */}
          <TabsContent value="outcomes" className="space-y-6">
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  {/* <TrendingUp className="h-5 w-5 text-primary" /> */}
                  <svg
                    className="h-5 w-5 text-primary"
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
                  <CardTitle>Historical Career Outcomes</CardTitle>
                </div>
                <CardDescription>Employment rates and salary data by graduation year</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Year</TableHead>
                      <TableHead>Employment Rate</TableHead>
                      <TableHead>Avg Salary</TableHead>
                      <TableHead>Median Salary</TableHead>
                      <TableHead>Time to Job</TableHead>
                      <TableHead>In-Field Rate</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {details?.outcomes?.map((outcome: any) => (
                      <TableRow key={outcome.graduation_year}>
                        <TableCell className="font-medium">{outcome.graduation_year}</TableCell>
                        <TableCell>
                          <Badge variant={outcome.employment_rate >= 90 ? "default" : "secondary"}>
                            {outcome.employment_rate}%
                          </Badge>
                        </TableCell>
                        <TableCell>{formatCurrency(outcome.avg_starting_salary)}</TableCell>
                        <TableCell>{formatCurrency(outcome.median_salary)}</TableCell>
                        <TableCell>{outcome.avg_time_to_employment} days</TableCell>
                        <TableCell>{outcome.employed_in_field_rate}%</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Job Placements Tab */}
          <TabsContent value="placements" className="space-y-6">
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  {/* <Building2 className="h-5 w-5 text-primary" /> */}
                  <svg
                    className="h-5 w-5 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <rect x="11" y="11" width="10" height="10" />
                    <rect x="15" y="15" width="4" height="4" />
                  </svg>
                  <CardTitle>Top Employers</CardTitle>
                </div>
                <CardDescription>Companies hiring graduates from this program</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Job Title</TableHead>
                      <TableHead>Industry</TableHead>
                      <TableHead>Salary Range</TableHead>
                      <TableHead>Placements</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {details?.placements?.map((placement: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{placement.company_name}</TableCell>
                        <TableCell>{placement.job_title}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{placement.industry}</Badge>
                        </TableCell>
                        <TableCell>
                          {formatCurrency(placement.salary_range_min)} - {formatCurrency(placement.salary_range_max)}
                        </TableCell>
                        <TableCell>
                          <Badge>{placement.placement_count} graduates</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-6">
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  {/* <Award className="h-5 w-5 text-primary" /> */}
                  <svg
                    className="h-5 w-5 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 14.79 13.89 12 21.59" />
                    <line x1="12" y1="3" x2="12" y2="22" />
                  </svg>
                  <CardTitle>Skills & Competencies</CardTitle>
                </div>
                <CardDescription>Key skills acquired through this program</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {details?.skills?.map((skill: any, index: number) => (
                    <Card key={index} className="border-border bg-muted/50">
                      <CardContent className="pt-6">
                        <div className="mb-2 flex items-center justify-between">
                          <h3 className="font-semibold">{skill.skill_name}</h3>
                          <Badge variant="outline">{skill.skill_category}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Proficiency: {skill.proficiency_level}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-muted-foreground">Market Demand:</span>
                            <span className="font-semibold text-primary">{skill.market_demand_score}/5.0</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <Button asChild size="lg">
            <Link href={`/insights/${programId}`}>
              {/* <Sparkles className="mr-2 h-5 w-5" /> */}
              <svg
                className="mr-2 h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="13 2 3 14 12 14 11 22 22 14 12 14" />
                <line x1="2" y1="22" x2="22" y2="2" />
              </svg>
              Get AI Insights
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/compare">Compare Programs</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
