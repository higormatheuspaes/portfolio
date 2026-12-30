'use client'

import { useEffect, useState } from 'react'
import ProjectDetails, { StackBadges } from '@/components/project-details'
import { UI, type Lang } from '@/lib/i18n'

export type Project = {
  id: string
  title: string
  description: string
  features: string | null
  stack: string | null
  image_url: string
  url_github: string
  url_live: string
  featured: boolean
}

const primaryLink = { background: 'var(--primary)', color: 'var(--on-primary)', border: '1px solid var(--primary)', padding: '8px 20px', borderRadius: '8px', fontSize: '13px' }
const secondaryLink = { ...primaryLink, background: 'transparent', color: 'var(--text)', border: '1px solid var(--border)' }

function ProjectLinks({ project, lang }: { project: Project; lang: Lang }) {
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

export default function ProjectsGrid({ projects, showFeatured = true, lang }: { projects: Project[]; showFeatured?: boolean; lang: Lang }) {
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${showFeatured ? 'auto-fill' : 'auto-fit'}, minmax(min(300px, 100%), 1fr))`, gap: '24px' }}>
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelected(project)}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)' }}
          >
            {project.image_url && (
              <img src={project.image_url} alt={project.title} style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'top', background: 'var(--bg)' }} />
            )}
            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '16px', color: 'var(--text)' }}>
                  <button type="button" aria-haspopup="dialog" style={{ font: 'inherit', color: 'inherit', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}>
                    {project.title}
                  </button>
                </h3>
                {showFeatured && project.featured && (
                  <span style={{ fontSize: '10px', border: '1px solid var(--support)', color: 'var(--support)', borderRadius: '4px', padding: '2px 6px', fontFamily: 'var(--font-mono)' }}>{UI[lang].featured}</span>
                )}
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', wordBreak: 'break-word' }}>
                {project.description}
              </p>
              <div style={{ margin: '12px 0 16px' }}><StackBadges stack={project.stack} /></div>
              <div style={{ marginTop: 'auto' }}><ProjectLinks project={project} lang={lang} /></div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
          <div role="dialog" aria-modal="true" aria-label={selected.title} onClick={(e) => e.stopPropagation()} style={{ position: 'relative', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <button type="button" autoFocus aria-label={UI[lang].close} onClick={() => setSelected(null)} style={{ position: 'absolute', top: '12px', right: '12px', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text)', cursor: 'pointer' }}>
              ✕
            </button>
            {selected.image_url && (
              <img src={selected.image_url} alt={selected.title} style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'top', background: 'var(--bg)' }} />
            )}
            <div style={{ padding: '24px' }}>
              <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '20px', color: 'var(--text)', marginBottom: '8px', paddingRight: '36px' }}>{selected.title}</h3>
              <ProjectDetails description={selected.description} features={selected.features} stack={selected.stack} lang={lang} />
              <ProjectLinks project={selected} lang={lang} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
