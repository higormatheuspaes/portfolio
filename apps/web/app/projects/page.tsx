import type { Metadata } from 'next'
import ProjectsPage from '@/components/pages/projects'

export const metadata: Metadata = {
  title: 'Projetos | Higor Matheus',
  alternates: { canonical: '/projects', languages: { 'pt-BR': '/projects', en: '/en/projects' } },
}

export default function Page() {
  return <ProjectsPage lang="pt" />
}
