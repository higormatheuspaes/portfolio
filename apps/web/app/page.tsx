import type { Metadata } from 'next'
import HomePage from '@/components/pages/home'

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: { 'pt-BR': '/', en: '/en' } },
}

export default function Page() {
  return <HomePage lang="pt" />
}
