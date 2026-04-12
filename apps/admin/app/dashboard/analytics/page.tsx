import { createClient } from "@/lib/supabase/client"
import { redirect } from "next/navigation"

// Remova a função getPageViews se não for usar o gráfico ainda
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

  if (!res.ok) {
    console.error('Umami API error:', res.status, await res.text())
    return null
  }

  return res.json()
}

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const stats = await getStats()

  // Calcula taxa de rejeição como porcentagem
  const bounceRate = stats?.visits
    ? Math.round((stats.bounces / stats.visits) * 100)
    : 0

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
              <p className="text-3xl font-medium">{stats.visitors ?? 0}</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm text-muted-foreground mb-1">Visualizações</p>
              <p className="text-3xl font-medium">{stats.pageviews ?? 0}</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm text-muted-foreground mb-1">Visitas</p>
              <p className="text-3xl font-medium">{stats.visits ?? 0}</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm text-muted-foreground mb-1">Taxa de rejeição</p>
              <p className="text-3xl font-medium">{bounceRate}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}