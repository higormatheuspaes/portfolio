import { createClient } from '@/lib/supabase/server'
import Header from '@/components/sections/header'
import Footer from '@/components/sections/footer'
import { UI, getTranslator, type Lang } from '@/lib/i18n'
import { getGalleries } from '@/lib/project-images'
import ProjectsGrid from '@/app/projects/projects-grid'

export default async function ProjectsPage({ lang }: { lang: Lang }) {
  const ui = UI[lang]
  const supabase = await createClient()
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('order_index')

  const translate = await getTranslator(supabase, lang)
  const galleries = await getGalleries(supabase, translate)

  return (
    <main lang={lang === 'en' ? 'en' : undefined} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header lang={lang} />
      <div style={{ flex: 1, padding: '120px 32px 80px', maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', marginBottom: '8px', letterSpacing: '2px' }}>
          {ui.allProjectsLabel}
        </p>
        <h1 style={{ fontFamily: 'var(--font-title)', fontSize: '40px', fontWeight: 700, color: 'var(--text)', marginBottom: '48px' }}>
          {ui.myProjects}
        </h1>
        <ProjectsGrid projects={(projects ?? []).map((row) => ({ ...translate(row, ['title', 'description', 'features']), images: galleries.get(row.id) ?? [] }))} lang={lang} />
      </div>
      <Footer lang={lang} />
    </main>
  )
}
