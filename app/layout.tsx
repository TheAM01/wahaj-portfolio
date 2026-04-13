import type { Metadata } from 'next'
import { Open_Sans, Vidaloka, Bruno_Ace_SC } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const openSans = Open_Sans({ subsets: ["latin"], variable: '--font-open-sans' });
const vidaloka = Vidaloka({ subsets: ["latin"], weight: '400', variable: '--font-vidaloka' });
const brunoAceSC = Bruno_Ace_SC({ subsets: ["latin"], weight: '400', variable: '--font-bruno-ace' });

export const metadata: Metadata = {
  title: 'Wahaj Muhammad Ali Khan - Software Engineer',
  description: 'Portfolio of Wahaj Muhammad Ali Khan, Software Engineering Student at University of Karachi (UBIT)',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} ${vidaloka.variable} ${brunoAceSC.variable} font-open-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
