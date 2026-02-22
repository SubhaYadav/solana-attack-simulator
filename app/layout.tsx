import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { MainLayout } from '@/components/layout/main-layout'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Solana Attack Simulator',
  description: 'Interactive Solana security training platform. Learn Anchor smart contract vulnerabilities and secure development practices.',
  generator: 'v0.app',
  keywords: ['Solana', 'security', 'smart contracts', 'Anchor', 'Web3', 'training'],
  openGraph: {
    title: 'Solana Attack Simulator',
    description: 'Learn how Solana smart contracts get exploited',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#00ff88',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  )
}
