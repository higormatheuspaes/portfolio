import TechIcon from '@/components/tech-icon'
import { UI, type Lang } from '@/lib/i18n'

type Props = {
  description: string | null
  features: string | null
  stack: string | null
  lang: Lang
}

const label = { fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--secondary)', letterSpacing: '1.5px', marginBottom: '6px' }
const text = { fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7, wordBreak: 'break-word' as const }

const lines = (s: string | null, sep: string | RegExp) => (s ?? '').split(sep).map((l) => l.trim()).filter(Boolean)

export function StackBadges({ stack }: { stack: string | null }) {
  const techs = lines(stack, ',')
  if (!techs.length) return null

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
      {techs.map((t) => (
        <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text)', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: '4px', padding: '2px 8px' }}>
          <TechIcon name={t} size={12} />
          {t}
        </span>
      ))}
    </div>
  )
}

export default function ProjectDetails({ description, features, stack, lang }: Props) {
  const ui = UI[lang]
  const items = lines(features, '\n').map((l) => l.replace(/^[-•*]\s*/, ''))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '20px' }}>
      {description && (
        <div>
          <p style={label}>{ui.whatItIs}</p>
          <p style={{ ...text, whiteSpace: 'pre-wrap' }}>{description}</p>
        </div>
      )}
      {items.length > 0 && (
        <div>
          <p style={label}>{ui.whatWasDone}</p>
          <ul style={{ ...text, paddingLeft: '18px', listStyle: 'disc' }}>
            {items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      )}
      {stack && (
        <div>
          <p style={label}>{ui.technologies}</p>
          <StackBadges stack={stack} />
        </div>
      )}
    </div>
  )
}
