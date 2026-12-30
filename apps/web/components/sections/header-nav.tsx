'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UI, langPath, switchPath, type Lang } from '@/lib/i18n'

type NavLink = { label: string; href: string }

function LanguageButton({ lang }: { lang: Lang }) {
  const label = lang === 'pt' ? 'View site in English' : 'Ver site em português'

  return (
    <Link href={switchPath(usePathname())} scroll={false} hrefLang={lang === 'pt' ? 'en' : 'pt-BR'} aria-label={label} title={label} className="lang-button">
      <span data-active={lang === 'pt'}>PT</span>
      <span data-active={lang === 'en'}>EN</span>
    </Link>
  )
}

export default function HeaderNav({ links, lang }: { links: NavLink[]; lang: Lang }) {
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
      background: 'rgba(17,17,19,0.95)',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <Link href={langPath(lang, '/')} style={{ fontFamily: 'var(--font-title)', fontSize: '20px', fontWeight: 700, color: 'var(--text)', textDecoration: 'none' }}>
        Higor<span style={{ color: 'var(--primary)' }}>.</span>
      </Link>

      {!isMobile && (
        <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} style={{ color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'var(--font-body)', textDecoration: 'none' }}>
              {link.label}
            </Link>
          ))}
          <LanguageButton lang={lang} />
        </nav>
      )}

      {isMobile && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <LanguageButton lang={lang} />
          <button aria-label={menuOpen ? UI[lang].closeMenu : UI[lang].openMenu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '24px' }}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      )}

      {isMobile && menuOpen && (
        <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} style={{ color: 'var(--text-muted)', fontSize: '15px', fontFamily: 'var(--font-body)', textDecoration: 'none' }}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
