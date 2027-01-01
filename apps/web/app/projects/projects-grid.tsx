'use client'

import { useState } from 'react'
import { Images } from 'lucide-react'
import { StackBadges } from '@/components/project-details'
import ProjectModal from '@/components/project-modal'
import ProjectLinks from '@/components/project-links'
import type { Slide } from '@/components/image-carousel'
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
  images: Slide[]
}

export default function ProjectsGrid({ projects, showFeatured = true, lang }: { projects: Project[]; showFeatured?: boolean; lang: Lang }) {
  const [selected, setSelected] = useState<Project | null>(null)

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
              <div style={{ position: 'relative' }}>
                <img src={project.image_url} alt={project.title} style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'top', background: 'var(--bg)' }} />
                {project.images.length > 0 && (
                  <span className="images-badge"><Images size={14} aria-hidden />{UI[lang].images(project.images.length + 1)}</span>
                )}
              </div>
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

      {selected && <ProjectModal project={selected} lang={lang} onClose={() => setSelected(null)} />}
    </>
  )
}
