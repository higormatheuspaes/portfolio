'use client'

import { useState } from 'react'

type Experience = {
  id: string
  role: string
  company: string
  period: string
  description: string
}

type Props = {
  experiences: Experience[]
}

export default function Experiences({ experiences }: Props) {
  const [selected, setSelected] = useState<string | null>(null)

  if (experiences.length === 0) return null

  return (
    <section id="experiences" style={{ padding: '80px 32px', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--purple)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
        EXPERIÊNCIAS
      </p>
      <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: '48px' }}>
        Onde já trabalhei
      </h2>

      <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '7px', top: 0, bottom: 0, width: '1px', background: 'var(--border)' }} />

        {experiences.map((exp) => (
          <div
            key={exp.id}
            style={{ paddingLeft: '32px', marginBottom: '32px', position: 'relative', cursor: 'pointer' }}
            onClick={() => setSelected(selected === exp.id ? null : exp.id)}
          >
            <div style={{
              position: 'absolute',
              left: 0,
              top: '4px',
              width: '15px',
              height: '15px',
              borderRadius: '50%',
              background: selected === exp.id ? 'var(--purple)' : 'var(--surface)',
              border: '2px solid var(--purple)',
              transition: 'background 0.2s',
            }} />

            <div style={{ marginBottom: '4px' }}>
              <span style={{ fontFamily: 'var(--font-title)', fontSize: '16px', color: 'var(--text)', fontWeight: 600 }}>{exp.role}</span>
            </div>
            <div style={{ marginBottom: '8px' }}>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--purple)' }}>{exp.company}</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)' }}> · {exp.period}</span>
            </div>

            {selected === exp.id && exp.description && (
              <div style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '14px',
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                wordBreak: 'break-word',
              }}>
                {exp.description}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}