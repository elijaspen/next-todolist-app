import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css' // Your Tailwind imports

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TaskMaster SaaS',
  description: 'A full-stack Next.js and Supabase application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      {/* The body tag receives the global font and wraps the entire app */}
      <body className={`${inter.className} antialiased min-h-screen`}>
        {children}
      </body>
    </html>
  )
}