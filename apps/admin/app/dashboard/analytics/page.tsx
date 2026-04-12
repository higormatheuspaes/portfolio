import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

async function getAnalytics() {
  const projectId = process.env.VERCEL_PROJECT_ID
  const token = process.env.VERCEL_TOKEN

  const res = await fetch(
    `https://vercel.com/api/v1/analytics?projectId=${projectId}&from=${Date.now() - 30 * 24 * 60 * 60 * 1000}&to=${Date.now()}&granularity=1d`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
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

  const analytics = await getAnalytics()

  return (
    <div>
      <h1 className="text-2xl font-medium mb-6">Analytics</h1>

      {!analytics ? (
        <p className="text-muted-foreground">Não foi possível carregar os dados de analytics.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-1">Visitantes únicos</p>
            <p className="text-3xl font-medium">{analytics?.uniqueVisitors ?? 0}</p>
          </div>
          <div className="rounded-lg border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-1">Visualizações</p>
            <p className="text-3xl font-medium">{analytics?.pageViews ?? 0}</p>
          </div>
          <div className="rounded-lg border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-1">Últimos 30 dias</p>
            <p className="text-3xl font-medium">{analytics?.totalEvents ?? 0}</p>
          </div>
        </div>
      )}
    </div>
  )
}