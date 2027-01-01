import type { Project } from '@/app/projects/projects-grid'
import { UI, type Lang } from '@/lib/i18n'

const primaryLink = { background: 'var(--primary)', color: 'var(--on-primary)', border: '1px solid var(--primary)', padding: '8px 20px', borderRadius: '8px', fontSize: '13px' }
const secondaryLink = { ...primaryLink, background: 'transparent', color: 'var(--text)', border: '1px solid var(--border)' }

export default function ProjectLinks({ project, lang }: { project: Project; lang: Lang }) {
  if (!project.url_live && !project.url_github) return null

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
      {project.url_live && (
        <a href={project.url_live} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={primaryLink}>
          {UI[lang].seeProject}
        </a>
      )}
      {project.url_github && (
        <a href={project.url_github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={secondaryLink}>
          GitHub
        </a>
      )}
    </div>
  )
}
