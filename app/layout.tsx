import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Digistore24 Analytics - Find Top Customers',
  description: 'Identify your most valuable customers for affiliate marketing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
