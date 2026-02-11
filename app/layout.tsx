import type { Metadata } from 'next'
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Built to Scale | 3-Day Virtual Summit for Founders Ready to Scale',
  description:
    'A 3-day virtual summit for 7-figure founders who are tired of duct-taping their growth. March 24-26, 2026. Featuring Kevin Harrington, Mike Michalowicz, and 16+ operators.',
  openGraph: {
    title: 'Built to Scale Summit — March 24-26, 2026',
    description:
      'Stop surviving at a higher revenue level. Start scaling cleanly. 3 days. 18+ speakers. Zero fluff.',
    type: 'website',
    url: 'https://builttoscalesummit.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Built to Scale Summit',
    description: 'The virtual summit for founders done duct-taping their growth.',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Built to Scale Virtual Summit',
  startDate: '2026-03-24T11:00:00-04:00',
  endDate: '2026-03-26T17:00:00-04:00',
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
  location: {
    '@type': 'VirtualLocation',
    url: 'https://builttoscalesummit.com',
  },
  description:
    'Virtual summit for high-revenue founders to scale brands, teams, and systems.',
  offers: [
    { '@type': 'Offer', name: 'Free Ticket', price: '0', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'VIP Ticket', price: '297', priceCurrency: 'USD' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
