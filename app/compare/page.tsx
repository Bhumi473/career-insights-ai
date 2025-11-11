import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ComparePage() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold">Compare Programs</h1>
          <p className="text-lg text-muted-foreground">Side-by-side comparison of career outcomes and ROI</p>
        </div>

        <Card className="border-border bg-card">
          <CardHeader>
            <div className="flex items-center gap-2">
              {/* Inline SVG for GitCompare icon */}
              <svg
                className="h-6 w-6 text-primary"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l3 3v14a2 2 0 0 1-2 2z"></path>
                <path d="M16 17h6m-3-3v3"></path>
              </svg>
              <CardTitle>Program Comparison Tool</CardTitle>
            </div>
            <CardDescription>Select multiple programs to compare their career outcomes and value</CardDescription>
          </CardHeader>
          <CardContent className="py-12 text-center">
            <p className="mb-6 text-muted-foreground">
              This feature allows you to compare multiple programs side-by-side with AI-powered analysis
            </p>
            <Button asChild size="lg">
              <Link href="/dashboard">Select Programs to Compare</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
