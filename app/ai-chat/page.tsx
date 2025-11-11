"use client"

import { useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

type ChatMessage = { id: string; role: "user" | "assistant"; content: string }

export default function AIChatPage() {
  const params = useSearchParams()
  const selectedProgramId = params.get("programId") || undefined

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content:
        "Hi! I'm Career Insights AI. I can provide detailed answers about educational programs, including multiple perspectives on career outcomes, ROI, job placement, and more. Ask me any question and I'll give you comprehensive insights!",
    },
  ])
  const [pendingInput, setPendingInput] = useState<string>("")
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  async function sendOfflineMessage(input: string) {
    if (!input.trim()) return
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: input }
    setMessages((m) => [...m, userMsg])
    setBusy(true)
    setNotice(null)

    try {
      const res = await fetch("/api/offline-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(({ role, content }) => ({ role, content })),
          programId: selectedProgramId,
          userQuery: input,
        }),
      })
      const data = await res.json()

      const insightContent = Array.isArray(data?.insights)
        ? data.insights.join("\n\n---\n\n")
        : data?.content || "Sorry, I couldn't generate insights right now."

      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: insightContent,
      }
      setMessages((m) => [...m, assistantMsg])
    } catch (e: any) {
      setNotice("Offline insights service is temporarily unavailable. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="container mx-auto max-w-2xl p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-pretty">Chat with Career Insights AI (Offline)</h1>
        <Link href="/dashboard" className="underline">
          Back to dashboard
        </Link>
      </header>

      <div className="rounded-md border p-4 mb-4 text-sm" role="status" aria-live="polite">
        This chat uses a local insights engine (no external AI or billing required). Ask about placements, salaries
        (INR/LPA), recruiters, ROI, or comparisons. Program context:{" "}
        {selectedProgramId ? `#${selectedProgramId}` : "none"}.
      </div>

      {notice && (
        <div className="rounded-md border p-4 mb-4 text-sm" role="alert">
          {notice}
        </div>
      )}

      <div className="space-y-4 mb-24">
        {messages.map((m) => (
          <div key={m.id} className="whitespace-pre-wrap">
            <strong>{m.role === "assistant" ? "AI: " : "You: "}</strong>
            <div>{m.content}</div>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          const input = (e.target as any).message.value as string
          setPendingInput("")
          ;(e.target as any).message.value = ""
          sendOfflineMessage(input)
        }}
        className="fixed bottom-0 left-0 right-0 mx-auto max-w-2xl p-6 bg-background"
      >
        <div className="flex gap-2">
          <input
            name="message"
            className="w-full rounded-md border p-3"
            placeholder="Ask about placements, salaries, ROI..."
            disabled={busy}
            onChange={(e) => setPendingInput(e.target.value)}
            defaultValue={pendingInput}
          />
          <button
            type="submit"
            className="rounded-md border px-3 py-2"
            disabled={busy}
            aria-label="Send message"
            title="Send"
          >
            {busy ? "Working..." : "Send"}
          </button>
        </div>
      </form>
    </main>
  )
}
