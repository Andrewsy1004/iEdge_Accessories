import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'iEdge Accessories',
  description: 'Accesorios premium para el ecosistema Apple. Experiencia de compra digital intuitiva, ágil y personalizada. Donde el diseño y la experiencia se encuentran.',
  keywords: ['Apple', 'accesorios', 'iPhone', 'MacBook', 'AirPods', 'Apple Watch', 'premium', 'Colombia'],
  icons: {
    icon: '/images/logo.png',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A7FE8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
