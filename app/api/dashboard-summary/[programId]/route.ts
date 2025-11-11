import { programsData } from "@/app/api/programs-data"

export async function GET(req: Request, { params }: { params: Promise<{ programId: string }> }) {
  const { programId } = await params
  const summary = programsData[programId]

  if (!summary) {
    return Response.json({ error: "Program not found" }, { status: 404 })
  }

  return Response.json(summary)
}
