import TechIcon from '@/components/tech-icon'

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
}

export default function Hero({ profile, technologies }: Props) {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 32px 80px',
      textAlign: 'center',
      position: 'relative',
      backgroundImage: 'url(/bg-hero.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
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
          color: 'var(--purple)',
          marginBottom: '8px',
          letterSpacing: '1px',
        }}>
          Olá mundo! Meu nome é {profile?.name ?? 'Dev'} e sou
        </p>

        <h1 style={{
          fontFamily: 'var(--font-title)',
          fontSize: '48px',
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

        {/* CORREÇÃO AQUI: Adicionada a tag <a> que estava faltando */}
        <a 
          href="https://ttlvbgujojtbukvrkeeg.supabase.co/storage/v1/object/public/resume/Higor_Matheus_Paes_CV.docx.pdf"
          download
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--purple)',
            color: 'white',
            padding: '10px 24px',
            borderRadius: '8px',
            fontSize: '14px',
            fontFamily: 'var(--font-body)',
            textDecoration: 'none',
          }}
        >
          Baixar currículo
        </a>

      </div>
    </section>
  )
}