'use client'

import { useState, useEffect } from 'react'

const links = [
  { label: 'Projetos', href: '#projects' },
  { label: 'Formações', href: '#formations' },
  { label: 'Experiências', href: '#experiences' },
  { label: 'Serviços', href: '#services' },
  { label: 'Contato', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    const onResize = () => setIsMobile(window.innerWidth < 768)
    onResize()
    window.addEventListener('scroll', onScroll)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: 'rgba(13,14,17,0.95)',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <a href="/" style={{ fontFamily: 'var(--font-title)', fontSize: '20px', fontWeight: 700, color: 'var(--text)', textDecoration: 'none' }}>
        Higor<span style={{ color: 'var(--purple)' }}>.</span>
      </a>

      {!isMobile && (
        <nav style={{ display: 'flex', gap: '32px' }}>
          {links.map((link) => (
            <a key={link.href} href={link.href} style={{ color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'var(--font-body)', textDecoration: 'none' }}>
              {link.label}
            </a>
          ))}
        </nav>
      )}

      {isMobile && (
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '24px' }}>
          {menuOpen ? '✕' : '☰'}
        </button>
      )}

      {isMobile && menuOpen && (
        <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} style={{ color: 'var(--text-muted)', fontSize: '15px', fontFamily: 'var(--font-body)', textDecoration: 'none' }}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}