import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import Header from '@/components/sections/header'
import Footer from '@/components/sections/footer'
import ProjectsGrid from './projects-grid'

export const metadata: Metadata = { title: 'Projetos | Higor Matheus' }

export default async function ProjectsPage() {
  const supabase = await createClient()
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('order_index')

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <div style={{ flex: 1, padding: '120px 32px 80px', maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', marginBottom: '8px', letterSpacing: '2px' }}>
          TODOS OS PROJETOS
        </p>
        <h1 style={{ fontFamily: 'var(--font-title)', fontSize: '40px', fontWeight: 700, color: 'var(--text)', marginBottom: '48px' }}>
          Meus projetos
        </h1>
        <ProjectsGrid projects={projects ?? []} />
      </div>
      <Footer />
    </main>
  )
}