import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/sections/footer'
import Header from '@/components/sections/header'

export const metadata: Metadata = { title: 'Página não encontrada | Higor Matheus' }

export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header lang="pt" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '120px 32px 80px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', marginBottom: '8px', letterSpacing: '2px' }}>
          ERRO 404
        </p>
        <h1 style={{ fontFamily: 'var(--font-title)', fontSize: '40px', fontWeight: 700, color: 'var(--text)', marginBottom: '12px' }}>
          Página não encontrada
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--text-muted)', marginBottom: '32px' }}>
          O endereço pode ter mudado ou não existir mais.
        </p>
        <Link href="/" style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--on-primary)', background: 'var(--primary)', borderRadius: '8px', padding: '12px 24px' }}>
          Voltar ao início
        </Link>
      </div>
      <Footer lang="pt" />
    </main>
  )
}
