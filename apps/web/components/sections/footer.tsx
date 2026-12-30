import { UI, type Lang } from '@/lib/i18n'

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer style={{
      padding: '24px 32px',
      borderTop: '1px solid var(--border)',
      textAlign: 'center',
    }}>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} Higor Matheus · {UI[lang].madeWith}
      </p>
    </footer>
  )
}