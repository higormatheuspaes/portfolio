import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AnalyticsDashboard from './AnalyticsDashboard'

const UMAMI_API = 'https://api.umami.is/v1'

async function fetchUmami(path: string) {
  const apiKey = process.env.UMAMI_API_KEY
  if (!apiKey) return null
  const res = await fetch(`${UMAMI_API}${path}`, {
    headers: { 'x-umami-api-key': apiKey },
    cache: 'no-store',
  })
  if (!res.ok) {
    console.error(`Umami fetch failed [${path}]:`, res.status, await res.text())
    return null
  }
  return res.json()
}

function getDateRange(days: number) {
  const now = new Date()
  const end = Date.now()

  if (days === 1) {
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    return { start: start.getTime(), end }
  }

  if (days === 7) {
    const start = new Date(now)
    start.setDate(now.getDate() - now.getDay()) // domingo desta semana
    start.setHours(0, 0, 0, 0)
    return { start: start.getTime(), end }
  }

  if (days === 30) {
    const start = new Date(now.getFullYear(), now.getMonth(), 1)
    return { start: start.getTime(), end }
  }

  if (days === 90) {
    const start = new Date(now.getFullYear(), now.getMonth() - 2, 1)
    return { start: start.getTime(), end }
  }

  // 365 - últimos 12 meses
  const start = new Date(now.getFullYear(), now.getMonth() - 11, 1)
  return { start: start.getTime(), end }
}

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { range: rangeParam } = await searchParams
  const days = Number(rangeParam ?? 1)

  const websiteId = process.env.UMAMI_WEBSITE_ID
  const { start, end } = getDateRange(days)
  const unit = days === 1 ? 'hour' : days === 365 ? 'month' : 'day'

  const base = `/websites/${websiteId}`
  const range = `startAt=${start}&endAt=${end}`

  const [stats, pageviews, active, browsers, os, devices, countries, regions, cities] =
    await Promise.all([
      fetchUmami(`${base}/stats?${range}`),
      fetchUmami(`${base}/pageviews?${range}&unit=${unit}&timezone=America/Sao_Paulo`),
      fetchUmami(`${base}/active`),
      fetchUmami(`${base}/metrics?${range}&type=browser&limit=10`),
      fetchUmami(`${base}/metrics?${range}&type=os&limit=10`),
      fetchUmami(`${base}/metrics?${range}&type=device&limit=10`),
      fetchUmami(`${base}/metrics?${range}&type=country&limit=10`),
      fetchUmami(`${base}/metrics?${range}&type=region&limit=10`),
      fetchUmami(`${base}/metrics?${range}&type=city&limit=10`),
    ])

  return (
    <AnalyticsDashboard
      stats={stats}
      pageviews={pageviews}
      active={active}
      browsers={browsers}
      os={os}
      devices={devices}
      countries={countries}
      regions={regions}
      cities={cities}
      umamiUrl={websiteId ? `https://cloud.umami.is/analytics/us/websites/${websiteId}` : 'https://cloud.umami.is'}
    />
  )
}