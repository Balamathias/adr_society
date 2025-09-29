import type { Metadata } from "next"
import { Lexend } from "next/font/google"
import "./globals.css"
import type React from "react"

const lexend = Lexend({ 
  subsets: ["latin"],
  variable: "--font-lexend",
})

export const metadata: Metadata = {
  title: "ADR Society - Ahmadu Bello University, Zaria",
  description: "Alternative Dispute Resolution Society at Ahmadu Bello University, promoting peaceful resolutions through education and practice",
  keywords: "ADR, law, mediation, arbitration, dispute resolution, law school, Ahmadu Bello University",
  authors: [{ name: "ADR Society" }],
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${lexend.className} min-h-screen bg-background antialiased`}>
        {children}
      </body>
    </html>
  )
}