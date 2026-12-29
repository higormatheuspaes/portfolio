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

const title = 'Higor Matheus | Desenvolvedor Full Stack'
const description = 'Portfólio de Higor Matheus, desenvolvedor full stack em Blumenau, SC. Sistemas web, automações e integrações com Laravel, Python, Java e Next.js.'

export const metadata: Metadata = {
  metadataBase: new URL('https://hpaesdev.com'),
  title,
  description,
  openGraph: { title, description, url: '/', siteName: 'Higor Matheus', locale: 'pt_BR', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
  <html lang="pt-BR" className={`${asap.variable} ${inconsolata.variable} ${mavenPro.variable}`} style={{ scrollBehavior: 'smooth' }}>
    <head>
      <script defer src="https://cloud.umami.is/script.js" data-website-id="de4c9a96-d3ee-4692-812c-74c33570c28a"></script>
    </head>
    <body>
      {children}
    </body>
  </html>
  )
}
