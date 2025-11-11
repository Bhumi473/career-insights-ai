import { generateText } from "ai"

export const runtime = "nodejs"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { programs } = body

    if (!programs || programs.length < 2) {
      return Response.json({ error: "Need at least 2 programs to compare" }, { status: 400 })
    }

    // Generate comparative analysis using LLM
    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt: `You are a career counseling expert helping parents compare educational programs.

Compare the following programs and provide a detailed analysis:

${programs
  .map(
    (p: any, i: number) => `
Program ${i + 1}: ${p.program_name}
- Institution: ${p.institution_name}
- Cost: $${p.total_cost?.toLocaleString()}
- Employment Rate: ${p.employment_rate}%
- Avg Starting Salary: $${p.avg_starting_salary?.toLocaleString()}
- Time to Employment: ${p.avg_time_to_employment} days
- Employed in Field: ${p.employed_in_field_rate}%
`,
  )
  .join("\n")}

Provide a comprehensive comparison covering:
1. Best Overall Value (which program offers the best ROI?)
2. Employment Outcomes (which has better job placement?)
3. Salary Potential (which leads to higher earnings?)
4. Cost Efficiency (which is the better financial investment?)
5. Risk Assessment (which is the safer choice?)
6. Recommendations (which program would you recommend and why?)

Be specific, use the data provided, and give clear reasoning for your recommendations.`,
    })

    return Response.json({ comparison: text })
  } catch (error) {
    console.error("[v0] Error comparing programs:", error)
    return Response.json({ error: "Failed to compare programs" }, { status: 500 })
  }
}
