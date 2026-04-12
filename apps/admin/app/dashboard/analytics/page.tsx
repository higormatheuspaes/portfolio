import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AnalyticsDashboard from './AnalyticsDashboard'

const UMAMI_API = 'https://api.umami.is/v1'

async function fetchUmami(path: string) {
  const apiKey = process.env.UMAMI_API_KEY
  const res = await fetch(`${UMAMI_API}${path}`, {
    headers: { 'x-umami-api-key': apiKey! },
    cache: 'no-store',
  })
  if (!res.ok) {
    console.error(`Umami fetch failed [${path}]:`, res.status, await res.text())
    return null
  }
  return res.json()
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
  const days = Number(rangeParam ?? 30)

  const websiteId = process.env.UMAMI_WEBSITE_ID
  const end = Date.now()
  const start = end - days * 24 * 60 * 60 * 1000
  const unit = days === 1 ? 'hour' : 'day'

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
    />
  )
}