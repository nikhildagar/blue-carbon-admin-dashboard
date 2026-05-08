import type React from "react"
import type { Metadata } from "next"
// import { Geist_Mono as GeistMono } from "next/font/google"
import "./globals.css"

// const geistMono = GeistMono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Forest Chain - Blockchain Plantation Tracker",
  description: "Blockchain-based plantation and carbon credit tracking system",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`bg-black text-white antialiased`}>{children}</body>
    </html>
  )
}
