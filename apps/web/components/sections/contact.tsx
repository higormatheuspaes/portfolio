import { UI, type Lang } from '@/lib/i18n'

type ContactLink = {
  id: string
  platform: string
  url: string
  icon: string
}

type Props = {
  links: ContactLink[]
  lang: Lang
}

// mailto:nome@site.com vira nome@site.com, e links perdem o https://www. e a barra do final
const readable = (url: string) => url.replace(/^(mailto:|https?:\/\/(www\.)?)/, '').replace(/\/$/, '')

export default function Contact({ links, lang }: Props) {
  const ui = UI[lang]
  if (links.length === 0) return null

  return (
    <section id="contact" style={{ padding: '80px 32px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
          {ui.contact.toUpperCase()}
        </p>
        <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: '8px' }}>
          {ui.likedMyWork}
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '40px' }}>
          {ui.getInTouch}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {links.map((link) => (
            <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px 20px', textDecoration: 'none' }}>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--text)' }}>{link.platform}</span>
                <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', overflowWrap: 'anywhere' }}>{readable(link.url)}</span>
              </span>
              <span aria-hidden="true" style={{ color: 'var(--text-muted)', fontSize: '18px', marginLeft: '12px' }}>→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
