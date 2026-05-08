import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GX Gym Management',
  description: 'نظام إدارة نادي رياضي متكامل مع Supabase وNext.js',
  themeColor: '#2563eb',
  manifest: '/manifest.json',
  icons: [
    { rel: 'icon', url: '/icon.svg' },
    { rel: 'apple-touch-icon', url: '/apple-touch-icon.svg' },
    { rel: 'mask-icon', url: '/icon-maskable.svg', color: '#2563eb' },
  ],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
      </body>
    </html>
  )
}
