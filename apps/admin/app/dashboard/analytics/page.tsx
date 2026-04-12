import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

async function getStats() {
  const apiKey = process.env.UMAMI_API_KEY
  const websiteId = process.env.UMAMI_WEBSITE_ID

  const end = Date.now()
  const start = end - 30 * 24 * 60 * 60 * 1000

  const res = await fetch(
    `https://api.umami.is/v1/websites/${websiteId}/stats?startAt=${start}&endAt=${end}`,
    {
      headers: {
        'x-umami-api-key': apiKey!,
      },
      cache: 'no-store',
    }
  )

  if (!res.ok) return null
  return res.json()
}

async function getPageViews() {
  const apiKey = process.env.UMAMI_API_KEY
  const websiteId = process.env.UMAMI_WEBSITE_ID

  const end = Date.now()
  const start = end - 30 * 24 * 60 * 60 * 1000

  const res = await fetch(
    `https://api.umami.is/v1/websites/${websiteId}/pageviews?startAt=${start}&endAt=${end}&unit=day&timezone=America/Sao_Paulo`,
    {
      headers: {
        'x-umami-api-key': apiKey!,
      },
      cache: 'no-store',
    }
  )

  if (!res.ok) return null
  return res.json()
}

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [stats, pageviews] = await Promise.all([getStats(), getPageViews()])

  return (
    <div>
      <h1 className="text-2xl font-medium mb-2">Analytics</h1>
      <p className="text-muted-foreground text-sm mb-6">Últimos 30 dias</p>

      {!stats ? (
        <p className="text-muted-foreground">Não foi possível carregar os dados.</p>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm text-muted-foreground mb-1">Visitantes únicos</p>
              <p className="text-3xl font-medium">{stats.visitors?.value ?? 0}</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm text-muted-foreground mb-1">Visualizações</p>
              <p className="text-3xl font-medium">{stats.pageviews?.value ?? 0}</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm text-muted-foreground mb-1">Visitas</p>
              <p className="text-3xl font-medium">{stats.visits?.value ?? 0}</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm text-muted-foreground mb-1">Taxa de rejeição</p>
              <p className="text-3xl font-medium">{stats.bounces?.value ?? 0}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}