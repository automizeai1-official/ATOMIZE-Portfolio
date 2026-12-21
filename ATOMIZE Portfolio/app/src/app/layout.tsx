import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Atomize AI — Custom software built around your business',
  description:
    'Custom websites, web apps, CRMs and dashboards shaped around how your business works. We train your team and stay on for support.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="bg-navy text-white font-sans font-light antialiased selection:bg-lime-brand selection:text-navy">
        {children}
      </body>
    </html>
  )
}
