import { UI, type Lang } from '@/lib/i18n'

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }

type Props = {
  githubUrl: string | undefined
  lang: Lang
}

const LEVELS = ['var(--border)', 'rgba(232,147,90,0.3)', 'rgba(232,147,90,0.5)', 'rgba(232,147,90,0.75)', 'var(--primary)']

export default async function GithubActivity({ githubUrl, lang }: Props) {
  const ui = UI[lang]
  const user = githubUrl?.match(/github\.com\/([^/?#]+)/i)?.[1]
  if (!user) return null

  // shortcut: API pública não-oficial (jogruber), troque pela GraphQL do GitHub com token se ela cair
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, { next: { revalidate: 86400 } }).catch(() => null)
  if (!res?.ok) return null
  const { total, contributions }: { total: { lastYear: number }; contributions: Day[] } = await res.json()

  // alinha a primeira coluna no domingo, como no GitHub
  const offset = new Date(`${contributions[0].date}T00:00:00Z`).getUTCDay()

  return (
    <section id="github" style={{ padding: '80px 32px', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
        {ui.githubActivity}
      </p>
      <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: '8px' }}>
        {ui.contributions(total.lastYear)}
      </h2>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <a href={githubUrl} target="_blank" style={{ fontSize: '13px', color: 'var(--primary)', border: '1px solid var(--border)', borderRadius: '999px', padding: '4px 16px' }}>
          {ui.githubProfile}
        </a>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', overflowX: 'auto' }}>
        <div style={{ display: 'grid', gridTemplateRows: 'repeat(7, 12px)', gridAutoFlow: 'column', gridAutoColumns: '12px', gap: '3px', width: 'max-content', margin: '0 auto' }}>
          {Array.from({ length: offset }, (_, i) => <span key={`pad-${i}`} />)}
          {contributions.map((d) => (
            <span
              key={d.date}
              title={ui.contributionsOn(d.count, new Date(`${d.date}T00:00:00Z`).toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', { timeZone: 'UTC' }))}
              style={{ background: LEVELS[d.level], borderRadius: '2px' }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px', marginTop: '12px', fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          {ui.less}
          {LEVELS.map((c) => <span key={c} style={{ width: '10px', height: '10px', borderRadius: '2px', background: c }} />)}
          {ui.more}
        </div>
      </div>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '12px' }}>
        {ui.githubNote}
      </p>
    </section>
  )
}
