import type { Metadata } from "next"
import { Fraunces, Manrope } from "next/font/google"

import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Elena Márquez — Photographer",
  description:
    "Elena Márquez is a photographer working between landscape, portraiture and quiet, documentary moments. Based in Lisbon, available for commissions worldwide.",
  openGraph: {
    title: "Elena Márquez — Photographer",
    description:
      "Landscape, portraiture and documentary photography. Based in Lisbon, available worldwide.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
