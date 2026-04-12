import type { Metadata } from 'next'
import { Asap, Inconsolata, Maven_Pro } from 'next/font/google'
import './globals.css'

const asap = Asap({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-asap',
})

const inconsolata = Inconsolata({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-inconsolata',
})

const mavenPro = Maven_Pro({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-maven',
})

export const metadata: Metadata = {
  title: 'Higor Matheus | Desenvolvedor Fullstack',
  description: 'Portfolio de Higor Matheus, desenvolvedor fullstack.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
  <html lang="pt-BR" style={{ scrollBehavior: 'smooth' }}>
    <head>
      <script defer src="https://cloud.umami.is/script.js" data-website-id="de4c9a96-d3ee-4692-812c-74c33570c28a"></script>
    </head>
    <body className={`${asap.variable} ${inconsolata.variable} ${mavenPro.variable}`}>
      {children}
    </body>
  </html>
  )
}