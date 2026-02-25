import type { Metadata } from 'next'

import './globals.css'
import ThemeProvider from '@/src/components/ThemeProvider'


export const metadata: Metadata = {
  title: 'LinkedIn-Style Feed',
  description: 'A responsive LinkedIn-style home page built with Material UI',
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
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider >
          {children}
        </ThemeProvider>

      </body>
    </html>
  )
}
