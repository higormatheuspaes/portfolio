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

type Props = {
  projects: Project[]
}

export default function Projects({ projects }: Props) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<Project | null>(null)

  if (projects.length === 0) return null

  const prev = () => setCurrent((c) => (c === 0 ? projects.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === projects.length - 1 ? 0 : c + 1))

  return (
    <section id="projects" style={{ padding: '80px 32px', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--purple)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
        MEU TRABALHO
      </p>
      <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: '8px' }}>
        Projetos em destaque
      </h2>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <a href="/projects" style={{ fontSize: '13px', color: 'var(--purple)', border: '1px solid var(--purple)', borderRadius: '999px', padding: '4px 16px' }}>
          ver todos os projetos →
        </a>
      </div>

      <div style={{ position: 'relative', padding: '0 48px' }}>
        <div style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: '24px', transform: `translateX(calc(-${current * 324}px))`, transition: 'transform 0.4s ease' }}>
          {projects.map((project, i) => (
            <div
              key={project.id}
              onClick={() => setSelected(project)}
              style={{
                minWidth: '300px',
                flex: '0 0 300px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                opacity: i === current ? 1 : 0.6,
                transition: 'opacity 0.3s',
              }}
            >
              {project.image_url && (
                <img src={project.image_url} alt={project.title} style={{ width: '100%', height: '160px', objectFit: 'contain', background: 'var(--bg)' }} />
              )}
              <div style={{ padding: '16px' }}>
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '16px', color: 'var(--text)', marginBottom: '6px' }}>{project.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', wordBreak: 'break-word', marginBottom: '12px' }}>{project.description}</p>
                <StackBadges stack={project.stack} />
              </div>
            </div>
          ))}
        </div>
        </div>

        <button onClick={prev} style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '50%', width: '36px', height: '36px', color: 'var(--text)', cursor: 'pointer', fontSize: '18px' }}>
          ‹
        </button>
        <button onClick={next} style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '50%', width: '36px', height: '36px', color: 'var(--text)', cursor: 'pointer', fontSize: '18px' }}>
          ›
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
        {projects.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? '20px' : '6px', height: '6px', borderRadius: '3px', background: i === current ? 'var(--purple)' : 'var(--border)', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }} />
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
                  <a href={selected.url_live} target="_blank" style={{ background: 'var(--purple)', color: 'white', padding: '8px 20px', borderRadius: '8px', fontSize: '13px' }}>
                    Ver projeto
                  </a>
                )}
                {selected.url_github && (
                  <a href={selected.url_github} target="_blank" style={{ border: '1px solid var(--purple)', color: 'var(--purple)', padding: '8px 20px', borderRadius: '8px', fontSize: '13px' }}>
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}