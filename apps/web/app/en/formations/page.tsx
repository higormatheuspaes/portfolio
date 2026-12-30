import type { Metadata } from 'next'
import FormationsPage from '@/components/pages/formations'

export const metadata: Metadata = {
  title: 'Education | Higor Matheus',
  alternates: { canonical: '/en/formations', languages: { 'pt-BR': '/formations', en: '/en/formations' } },
}

export default function Page() {
  return <FormationsPage lang="en" />
}
