import TechIcon from '@/components/tech-icon'
import { UI, type Lang } from '@/lib/i18n'

type Technology = {
  id: string
  name: string
  icon: string
}

type Profile = {
  id: string
  name: string
  role: string
  bio: string
  avatar_url: string
}

type Props = {
  profile: Profile | null
  technologies: Technology[]
  resumeUrl: string
  lang: Lang
}

export default function Hero({ profile, technologies, resumeUrl, lang }: Props) {
  const ui = UI[lang]

  return (
    <section id="hero" className="hero-bg" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 32px 80px',
      textAlign: 'center',
      position: 'relative',
    }}>
      <div style={{
        maxWidth: '600px',
        width: '100%',
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        {profile?.avatar_url && (
          <img
            src={profile.avatar_url}
            alt={profile.name}
            style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--border)',
              marginBottom: '24px',
            }}
          />
        )}

        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '13px',
          color: 'var(--secondary)',
          marginBottom: '8px',
          letterSpacing: '1px',
        }}>
          {ui.hello(profile?.name ?? 'Dev')}
        </p>

        <h1 style={{
          fontFamily: 'var(--font-title)',
          fontSize: 'clamp(34px, 9vw, 48px)',
          fontWeight: 700,
          color: 'var(--text)',
          marginBottom: '16px',
          lineHeight: 1.1,
        }}>
          {profile?.role ?? 'Desenvolvedor Fullstack'}
        </h1>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '15px',
          color: 'var(--text-muted)',
          lineHeight: 1.7,
          maxWidth: '480px',
          marginBottom: '32px',
        }}>
          {profile?.bio ?? ''}
        </p>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          justifyContent: 'center',
          marginBottom: '24px',
        }}>
          {technologies.map((tech) => (
            <span key={tech.id} style={{ 
              background: 'var(--surface)', 
              border: '1px solid var(--border)', 
              borderRadius: '999px', 
              padding: '4px 14px', 
              fontSize: '12px', 
              color: 'var(--text-muted)', 
              fontFamily: 'var(--font-mono)', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px' 
            }}>
              <TechIcon name={tech.name} size={14} />
              {tech.name}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
          <a 
            href={resumeUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--primary)',
              color: 'var(--on-primary)',
              padding: '10px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'var(--font-body)',
              textDecoration: 'none',
            }}
          >
            {ui.resume}
          </a>
          <a href="#projects" style={{ color: 'var(--text)', border: '1px solid var(--border)', background: 'var(--surface)', padding: '10px 24px', borderRadius: '8px', fontSize: '14px', fontFamily: 'var(--font-body)' }}>
            {ui.seeProjects}
          </a>
        </div>

      </div>
    </section>
  )
}