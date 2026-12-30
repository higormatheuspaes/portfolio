'use client'

import { useState } from 'react'
import { formationYear } from '@/lib/formation-year'

type Formation = {
  id: string
  title: string
  institution: string
  year: number
  certificate_url: string
}

type Props = {
  formations: Formation[]
}

export default function Formations({ formations }: Props) {
  const [selected, setSelected] = useState<Formation | null>(null)

  if (formations.length === 0) return null

  const visible = formations.slice(0, 3)
  const hasMore = formations.length > 3

  return (
    <section id="formations" style={{ padding: '80px 32px', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
        FORMAÇÕES
      </p>
      <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: hasMore ? '8px' : '40px' }}>
        Minha trajetória acadêmica
      </h2>

      {hasMore && (
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <a href="/formations" style={{ fontSize: '13px', color: 'var(--primary)', border: '1px solid var(--border)', borderRadius: '999px', padding: '4px 16px' }}>
            ver todas as formações →
          </a>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {visible.map((formation) => (
          <div
            key={formation.id}
            onClick={() => formation.certificate_url && setSelected(formation)}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '20px',
              cursor: formation.certificate_url ? 'pointer' : 'default',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={(e) => { if (formation.certificate_url) (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)' }}
          >
            <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '15px', color: 'var(--text)', marginBottom: '6px' }}>{formation.title}</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)' }}>{formation.institution} · {formationYear(formation.year)}</p>
            {formation.certificate_url && (
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--primary)', background: 'rgba(232,147,90,0.1)', borderRadius: '4px', padding: '2px 8px', display: 'inline-block', marginTop: '10px' }}>
                ver certificado
              </span>
            )}
          </div>
        ))}
      </div>

      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', maxWidth: '700px', width: '100%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '18px', color: 'var(--text)' }}>{selected.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)' }}>{selected.institution} · {formationYear(selected.year)}</p>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '20px' }}>✕</button>
            </div>
            <div style={{ padding: '20px' }}>
              {selected.certificate_url.endsWith('.pdf') ? (
                <iframe src={selected.certificate_url} style={{ width: '100%', height: '500px', border: 'none', borderRadius: '8px' }} />
              ) : (
                <img src={selected.certificate_url} alt={selected.title} style={{ width: '100%', borderRadius: '8px' }} />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}