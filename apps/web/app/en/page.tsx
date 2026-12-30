import type { Metadata } from 'next'
import HomePage from '@/components/pages/home'

const title = 'Higor Matheus | Full Stack Developer'
const description = 'Portfolio of Higor Matheus, a full stack developer in Blumenau, Brazil. Web systems, automation and integrations with Laravel, Python, Java and Next.js.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/en', languages: { 'pt-BR': '/', en: '/en' } },
  openGraph: { title, description, url: '/en', siteName: 'Higor Matheus', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function Page() {
  return <HomePage lang="en" />
}
