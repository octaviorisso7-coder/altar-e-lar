import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Altar & Lar — Produtos Religiosos para sua Casa',
    template: '%s | Altar & Lar',
  },
  description: 'Decoração sacra, terços, velas, livros devocionais e acessórios de fé. Produtos selecionados para transformar seu lar em um altar vivo. Entrega para todo o Brasil.',
  keywords: ['produtos religiosos', 'artigos católicos', 'decoração sacra', 'terços', 'velas aromáticas', 'livros devocionais', 'presentes cristãos'],
  authors: [{ name: 'Altar & Lar' }],
  creator: 'Altar & Lar',
  publisher: 'Altar & Lar',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://altar-e-lar.pages.dev',
    siteName: 'Altar & Lar',
    title: 'Altar & Lar — Produtos Religiosos para sua Casa',
    description: 'Decoração sacra, terços, velas, livros devocionais e acessórios de fé. Transforme seu lar em um altar vivo.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Altar & Lar - Produtos Religiosos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Altar & Lar — Produtos Religiosos',
    description: 'Decoração sacra, terços, velas, livros devocionais e acessórios de fé.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#1B2A4A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}