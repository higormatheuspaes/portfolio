import type { Metadata } from 'next'
import FormationsPage from '@/components/pages/formations'

export const metadata: Metadata = {
  title: 'Formações | Higor Matheus',
  alternates: { canonical: '/formations', languages: { 'pt-BR': '/formations', en: '/en/formations' } },
}

export default function Page() {
  return <FormationsPage lang="pt" />
}
