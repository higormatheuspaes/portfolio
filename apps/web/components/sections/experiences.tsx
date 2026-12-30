'use client'

import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { UI, formatPeriod, type Lang } from '@/lib/i18n'

type Experience = {
  id: string
  role: string
  company: string
  period: string
  description: string | null
}

type Props = {
  experiences: Experience[]
  lang: Lang
}

// Ignora acento, maiúsculas e espaços, para cargos da mesma empresa caírem no mesmo grupo
const companyKey = (name: string) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase()

const isCurrent = (period: string) => /atual|presente|hoje/i.test(period)

function groupByCompany(experiences: Experience[]) {
  const groups = new Map<string, Experience[]>()
  for (const exp of experiences) {
    const key = companyKey(exp.company)
    groups.set(key, [...(groups.get(key) ?? []), exp])
  }
  return [...groups.entries()]
}

export default function Experiences({ experiences, lang }: Props) {
  const [open, setOpen] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 80%', 'end 60%'] })

  if (experiences.length === 0) return null

  return (
    <section id="experiences" style={{ padding: '80px 32px', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
        {UI[lang].experiences.toUpperCase()}
      </p>
      <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: '48px' }}>
        {UI[lang].whereIWorked}
      </h2>

      <div ref={listRef} style={{ maxWidth: '520px', margin: '0 auto', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '6px', top: '10px', bottom: '16px', width: '2px', background: 'var(--border)' }} />
        <motion.div style={{ position: 'absolute', left: '6px', top: '10px', bottom: '16px', width: '2px', background: 'var(--primary)', transformOrigin: 'top', scaleY: reduceMotion ? 1 : scrollYProgress }} />

        {groupByCompany(experiences).map(([key, roles], i, all) => {
          const current = roles.some((r) => isCurrent(r.period))
          const active = roles.some((r) => r.id === open)

          return (
            <div key={key} style={{ position: 'relative', paddingLeft: '36px', marginBottom: i === all.length - 1 ? 0 : '36px' }}>
              <span style={{
                position: 'absolute',
                left: 0,
                top: '5px',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: current || active ? 'var(--primary)' : 'var(--bg)',
                border: '2px solid var(--primary)',
                boxShadow: current || active ? '0 0 0 4px rgba(232,147,90,0.25)' : '0 0 0 0 rgba(232,147,90,0)',
                transition: 'background 0.3s, box-shadow 0.3s',
              }} />
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: '24px', color: 'var(--secondary)' }}>{roles[0].company}</p>

              {roles.map((exp) => {
                const expanded = open === exp.id
                const heading = (
                  <>
                    <span style={{ fontFamily: 'var(--font-title)', fontSize: '17px', fontWeight: 600, color: 'var(--text)' }}>
                      {exp.role}
                      {exp.description && <span aria-hidden="true" className="exp-icon" style={{ color: 'var(--primary)', marginLeft: '8px', fontWeight: 400 }}>+</span>}
                    </span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {formatPeriod(exp.period, lang)}
                      {isCurrent(exp.period) && <span aria-hidden="true" style={{ display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%', background: 'var(--support)', marginLeft: '8px', verticalAlign: '1px' }} />}
                    </span>
                  </>
                )
                const row = { display: 'flex', flexWrap: 'wrap' as const, justifyContent: 'space-between', alignItems: 'baseline', gap: '0 12px', width: '100%', padding: '6px 0', textAlign: 'left' as const }

                if (!exp.description) return <div key={exp.id} style={row}>{heading}</div>

                return (
                  <div key={exp.id} className="exp-item" data-open={expanded}>
                    <button type="button" aria-expanded={expanded} aria-controls={`exp-${exp.id}`} onClick={() => setOpen(expanded ? null : exp.id)} style={{ ...row, background: 'none', border: 'none', cursor: 'pointer' }}>
                      {heading}
                    </button>
                    <div id={`exp-${exp.id}`} className="exp-panel">
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7, wordBreak: 'break-word', whiteSpace: 'pre-line' }}>
                        {exp.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </section>
  )
}
