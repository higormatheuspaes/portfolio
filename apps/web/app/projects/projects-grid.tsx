'use client'

import { useState } from 'react'
import ProjectDetails, { StackBadges } from '@/components/project-details'

type Project = {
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

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelected(project)}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--purple)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)' }}
          >
            {project.image_url && (
              <img src={project.image_url} alt={project.title} style={{ width: '100%', height: '180px', objectFit: 'contain', background: 'var(--bg)' }} />
            )}
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '16px', color: 'var(--text)' }}>{project.title}</h3>
                {project.featured && (
                  <span style={{ fontSize: '10px', background: 'rgba(187,114,233,0.15)', color: 'var(--purple)', borderRadius: '4px', padding: '2px 6px', fontFamily: 'var(--font-mono)' }}>destaque</span>
                )}
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', wordBreak: 'break-word' }}>
                {project.description}
              </p>
              <div style={{ marginTop: '12px' }}><StackBadges stack={project.stack} /></div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            {selected.image_url && (
              <img src={selected.image_url} alt={selected.title} style={{ width: '100%', height: '200px', objectFit: 'contain', background: 'var(--bg)' }} />
            )}
            <div style={{ padding: '24px' }}>
              <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '20px', color: 'var(--text)', marginBottom: '8px' }}>{selected.title}</h3>
              <ProjectDetails description={selected.description} features={selected.features} stack={selected.stack} />
              <div style={{ display: 'flex', gap: '12px' }}>
                {selected.url_live && (
                  <a href={selected.url_live} target="_blank" style={{ background: 'var(--purple)', color: 'white', padding: '8px 20px', borderRadius: '8px', fontSize: '13px', textDecoration: 'none' }}>
                    Ver projeto
                  </a>
                )}
                {selected.url_github && (
                  <a href={selected.url_github} target="_blank" style={{ border: '1px solid var(--purple)', color: 'var(--purple)', padding: '8px 20px', borderRadius: '8px', fontSize: '13px', textDecoration: 'none' }}>
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}