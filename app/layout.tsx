import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { NavHeader } from "@/components/nav-header"
import Link from "next/link"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Career Insights AI - Make Informed Education Investments",
  description: "AI-powered insights into career outcomes, employment rates, and post-graduation support for parents",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <NavHeader />
        <Link href="/ai-chat" className="nav-link">
          AI Chat
        </Link>
        <main>{children}</main>
      </body>
    </html>
  )
}
