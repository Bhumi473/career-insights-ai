import { consumeStream, convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const { messages = [] }: { messages?: UIMessage[] } = body

  const systemPrompt =
    "You are Career Insights AI for parents evaluating Indian universities. " +
    "Use verified facts for Vignan's Foundation for Science, Technology and Research (VFSTR), Guntur: " +
    "• 2024 median package: BTech 6.96 LPA; MTech 6.2 LPA (Shiksha). " +
    "• 2024 placed students: 811 BTech, 94 MTech (Shiksha). " +
    "• Highest package reported: 44 LPA in 2023 (Collegedunia). " +
    "• Frequent recruiters: Amazon, Samsung, Infosys, TCS, Wipro, Accenture, Cognizant, Rakuten, DBS, HSBC (Shiksha/Collegedunia). " +
    "Always answer in INR with LPA for salaries. If asked for sources, cite: Shiksha and Collegedunia. " +
    "If data is program-specific and not publicly available, say so and use the closest published overall figure with that caveat."

  try {
    const result = streamText({
      model: "openai/gpt-4o-mini",
      system: systemPrompt,
      messages: convertToModelMessages(messages),
      abortSignal: req.signal,
    })

    return result.toUIMessageStreamResponse({
      onFinish: async () => {},
      consumeSseStream: consumeStream,
    })
  } catch (e: any) {
    // Return a friendly 200 with an explanatory text that the client can display.
    const msg =
      "The AI Gateway is not enabled for this project. You can still use 'Offline insights' to get helpful guidance."
    return new Response(JSON.stringify({ error: msg }), {
      status: 200,
      headers: { "content-type": "application/json" },
    })
  }
}
