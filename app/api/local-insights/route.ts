import { NextResponse } from "next/server"

function inr(amount: number) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `₹${Math.round(amount).toLocaleString("en-IN")}`
  }
}

export async function POST(req: Request) {
  try {
    const { prompt, programId }: { prompt?: string; programId?: string } = await req.json().catch(() => ({}))
    if (!programId) {
      return NextResponse.json({ text: "Please select a program to analyze." }, { status: 200 })
    }

    // Build absolute origin to call our own summary API reliably
    const origin = new URL(req.url).origin
    const res = await fetch(`${origin}/api/dashboard-summary/${programId}`, { cache: "no-store" })
    if (!res.ok) {
      return NextResponse.json(
        {
          text: "I couldn't load summary data for that program. Please try a different one from the dashboard.",
        },
        { status: 200 },
      )
    }

    const data = await res.json()
    const p = data.program || {}
    const k = data.key_metrics || {}

    // Compose a helpful, parent–friendly insight without an LLM.
    const bullets: string[] = []
    if (typeof k.employment_rate === "number") {
      bullets.push(`Employment rate: ${k.employment_rate}%`)
    }
    if (typeof k.avg_starting_salary === "number") {
      bullets.push(`Average starting salary: ${inr(k.avg_starting_salary)} (INR)`)
    }
    if (typeof k.median_salary === "number") {
      bullets.push(`Median salary: ${inr(k.median_salary)} (INR)`)
    }
    if (typeof k.avg_time_to_employment === "number") {
      bullets.push(`Average time to employment: ${k.avg_time_to_employment} days`)
    }
    if (typeof k.employed_in_field_rate === "number") {
      bullets.push(`Employed in-field: ${k.employed_in_field_rate}%`)
    }
    if (typeof k.top_employers_count === "number") {
      bullets.push(`Top employer count tracked: ${k.top_employers_count}`)
    }
    if (typeof k.support_services_count === "number") {
      bullets.push(`Support services available: ${k.support_services_count}`)
    }
    if (typeof k.placed_count === "number") {
      bullets.push(`Recent placed students: ${k.placed_count}`)
    }

    const head = [
      p?.institution_name ? `${p.institution_name}` : "Selected Institution",
      p?.name ? `Program: ${p.name}` : "Program",
      p?.degree_level ? `Degree level: ${p.degree_level}` : "",
      p?.field_of_study ? `Field: ${p.field_of_study}` : "",
    ]
      .filter(Boolean)
      .join(" · ")

    const advice = [
      "What this means for parents:",
      "- Stronger employment rate and faster time-to-employment generally indicate better outcomes.",
      "- Compare total program cost to early-career salary to estimate break-even period.",
      "- Ask the college for role-wise placement split (core vs. non-core) and internship conversion statistics.",
      "- Use support services early (career center, mock interviews, alumni connects).",
    ].join("\n")

    const note =
      "Note: This offline insight was generated without an AI model because the AI Gateway is not enabled. Enable the AI Gateway or add billing to unlock conversational analysis."

    const text = `Career Insights (Offline)
${head}

Key metrics:
- ${bullets.join("\n- ")}

${advice}

${note}
${prompt ? `\nYour question: ${prompt}` : ""}`

    return NextResponse.json({ text }, { status: 200 })
  } catch (err: any) {
    return NextResponse.json({ text: "Unexpected error while generating offline insights." }, { status: 200 })
  }
}
