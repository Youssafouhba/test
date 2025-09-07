import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import { ReduxProvider } from "../components/providers/redux-provider"

export const metadata: Metadata = {
  title: "Pokemon Explorer",
  description: "Explore Pokemon with infinite scroll and detailed information",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {/* Wrap children with Redux provider and Suspense boundary */}
        <Suspense fallback={<div>Loading...</div>}>
          <ReduxProvider>{children}</ReduxProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
