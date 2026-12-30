import { createClient } from '@/lib/supabase/server'
import Header from '@/components/sections/header'
import Footer from '@/components/sections/footer'
import { UI, getTranslator, type Lang } from '@/lib/i18n'
import FormationsGrid from '@/app/formations/formations-grid'

export default async function FormationsPage({ lang }: { lang: Lang }) {
  const ui = UI[lang]
  const supabase = await createClient()
  const { data: formations } = await supabase
    .from('formations')
    .select('*')
    .order('order_index')

  const translate = await getTranslator(supabase, lang)

  return (
    <main lang={lang === 'en' ? 'en' : undefined} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header lang={lang} />
      <div style={{ flex: 1, padding: '120px 32px 80px', maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', marginBottom: '8px', letterSpacing: '2px' }}>
          {ui.allFormationsLabel}
        </p>
        <h1 style={{ fontFamily: 'var(--font-title)', fontSize: '40px', fontWeight: 700, color: 'var(--text)', marginBottom: '48px' }}>
          {ui.education}
        </h1>
        <FormationsGrid formations={(formations ?? []).map((row) => translate(row, ['title', 'institution']))} lang={lang} />
      </div>
      <Footer lang={lang} />
    </main>
  )
}
