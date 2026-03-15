import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Norb Websites',
  description: 'Norb Custom Websites',
  icons: {
    icon: [
      {
        url: '/images/logo.jpeg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/images/logo.jpeg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/images/logo.jpeg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/images/logo.jpeg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
