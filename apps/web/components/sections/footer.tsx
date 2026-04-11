export default function Footer() {
  return (
    <footer style={{
      padding: '24px 32px',
      borderTop: '1px solid var(--border)',
      textAlign: 'center',
    }}>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} Higor Matheus · Feito com Next.js e Supabase
      </p>
    </footer>
  )
}