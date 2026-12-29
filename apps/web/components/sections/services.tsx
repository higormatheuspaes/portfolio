type Service = {
  id: string
  title: string
  description: string
  icon: string
}

type Props = {
  services: Service[]
}

export default function Services({ services }: Props) {
  if (services.length === 0) return null

  return (
    <section id="services" style={{ padding: '80px 32px', background: 'var(--surface)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--secondary)', textAlign: 'center', marginBottom: '8px', letterSpacing: '2px' }}>
          MEUS SERVIÇOS
        </p>
        <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--text)', textAlign: 'center', marginBottom: '48px' }}>
          Como posso ajudar o seu negócio
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {services.map((service) => (
            <div key={service.id} style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '28px',
            }}>
              {service.icon && (
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>{service.icon}</div>
              )}
              <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '18px', color: 'var(--text)', marginBottom: '10px' }}>
                {service.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}