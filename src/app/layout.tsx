import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://vibato.io'),
  title: {
    default: 'DOSSIER by VIBATO — Fichas Tecnicas con IA',
    template: '%s — DOSSIER by VIBATO',
  },
  description:
    'Digitaliza tus fichas tecnicas de producto con inteligencia artificial. Extraccion automatica de datos y descripciones en 4 idiomas.',
  openGraph: {
    title: 'DOSSIER by VIBATO — Fichas Tecnicas con IA',
    description:
      'Digitaliza tus fichas tecnicas de producto con inteligencia artificial. Extraccion automatica de datos y descripciones en 4 idiomas.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <a href="#main-content" className="skip-to-content">
          Saltar al contenido
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
