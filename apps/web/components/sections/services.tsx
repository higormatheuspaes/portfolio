import { Code, Database, Layers, Monitor, Server, Smartphone, Workflow, Wrench, type LucideIcon } from 'lucide-react'
import { UI, type Lang } from '@/lib/i18n'

// Os nomes precisam ser os mesmos da lista de ícones do painel admin
const ICONS: Record<string, LucideIcon> = {
  monitor: Monitor,
  layers: Layers,
  workflow: Workflow,
  wrench: Wrench,
  code: Code,
  server: Server,
  database: Database,
  smartphone: Smartphone,
}

type Service = {
  id: string
  title: string
  description: string | null
  icon: string | null
}

type Props = {
  services: Service[]
  lang: Lang
}

export default function Services({ services, lang }: Props) {
  if (services.length === 0) return null

  return (
    <section id="services" style={{ padding: '80px 32px', background: 'var(--surface)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
          {UI[lang].services.toUpperCase()}
        </p>
        <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: '48px' }}>
          {UI[lang].whatIDo}
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = ICONS[service.icon ?? '']

            return (
              <div key={service.id} style={{
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '24px',
              }}>
                {Icon && <Icon aria-hidden="true" size={26} strokeWidth={1.75} style={{ color: 'var(--primary)', marginBottom: '16px' }} />}
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '18px', color: 'var(--text)', marginBottom: '10px' }}>
                  {service.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
