import Link from 'next/link'
import ProjectsGrid, { type Project } from '@/app/projects/projects-grid'

export default function Projects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null

  return (
    <section id="projects" style={{ padding: '80px 32px', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
        MEU TRABALHO
      </p>
      <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: '8px' }}>
        Projetos em destaque
      </h2>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <Link href="/projects" style={{ fontSize: '13px', color: 'var(--primary)', border: '1px solid var(--border)', borderRadius: '999px', padding: '4px 16px' }}>
          ver todos os projetos →
        </Link>
      </div>
      <ProjectsGrid projects={projects} showFeatured={false} />
    </section>
  )
}
