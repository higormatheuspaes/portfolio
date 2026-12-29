'use client'

import { useState, useTransition } from 'react'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { ptBR } from 'date-fns/locale'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Users, Eye, MousePointerClick, TrendingDown, Clock, ExternalLink,
} from 'lucide-react'

type Metric = { x: string; y: number }

interface Props {
  stats: {
    visitors: number
    pageviews: number
    visits: number
    bounces: number
    totaltime: number
  } | null
  pageviews: {
    pageviews: { x: string; y: number }[]
    sessions: { x: string; y: number }[]
  } | null
  active: { visitors: number } | null
  browsers: Metric[] | null
  os: Metric[] | null
  devices: Metric[] | null
  countries: Metric[] | null
  regions: Metric[] | null
  cities: Metric[] | null
  umamiUrl: string
}

const DATE_OPTIONS = [
  { label: '24h', days: 1 },
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '90d', days: 90 },
  { label: '12m', days: 365 },
]

function fmtDuration(ms: number) {
  const s = Math.floor(ms / 1000)
  const m = Math.floor(s / 60)
  const h = Math.floor(m / 60)
  if (h > 0) return `${h}h ${m % 60}m`
  if (m > 0) return `${m}m ${s % 60}s`
  return `${s}s`
}

function bounceRate(bounces: number, visits: number) {
  if (!visits) return '0%'
  return `${Math.round((bounces / visits) * 100)}%`
}

function fmtDate(d: unknown, rangeDays?: number) {
  const str = String(d ?? '')
  try {
    const parsed = parseISO(str)
    if (rangeDays === 1) return format(parsed, 'HH:mm', { locale: ptBR })
    if (rangeDays === 365) return format(parsed, 'MMM/yy', { locale: ptBR })
    return format(parsed, 'dd/MM', { locale: ptBR })
  } catch { return str }
}

function generateSlots(rangeDays: number): string[] {
  const now = new Date()

  if (rangeDays === 1) {
    return Array.from({ length: 24 }, (_, i) => {
      const d = new Date()
      d.setHours(i, 0, 0, 0)
      return d.toISOString()
    })
  }

  if (rangeDays === 7) {
    const start = new Date(now)
    start.setDate(now.getDate() - now.getDay())
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      d.setHours(0, 0, 0, 0)
      return d.toISOString().split('T')[0]
    })
  }

  if (rangeDays === 30) {
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
    return Array.from({ length: daysInMonth }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), i + 1)
      return d.toISOString().split('T')[0]
    })
  }

  if (rangeDays === 90) {
    return Array.from({ length: 3 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - 2 + i, 1)
      const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
      return Array.from({ length: daysInMonth }, (_, j) => {
        const day = new Date(d.getFullYear(), d.getMonth(), j + 1)
        return day.toISOString().split('T')[0]
      })
    }).flat()
  }

  // 12 meses
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1)
    return d.toISOString().split('T')[0]
  })
}

function matchSlot(sessionDate: string, slot: string, rangeDays: number): boolean {
  const s = new Date(sessionDate)
  const sl = new Date(slot)

  if (rangeDays === 1) {
    return s.getHours() === sl.getHours()
  }

  if (rangeDays <= 90) {
    return s.toISOString().split('T')[0] === slot
  }

  return s.getFullYear() === sl.getFullYear() && s.getMonth() === sl.getMonth()
}

function OnlineBadge({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm bg-card">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
      </span>
      <span className="font-medium">{count}</span>
      <span className="text-muted-foreground">online agora</span>
    </div>
  )
}

function DateFilter({ selected, onChange }: { selected: number; onChange: (d: number) => void }) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {DATE_OPTIONS.map((opt) => (
        <button
          key={opt.label}
          onClick={() => onChange(opt.days)}
          className={[
            'text-xs px-3 py-1.5 rounded-full border transition-colors cursor-pointer',
            selected === opt.days
              ? 'bg-foreground text-background border-foreground'
              : 'bg-card text-muted-foreground border-border hover:text-foreground hover:bg-muted',
          ].join(' ')}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

function StatCard({
  icon: Icon, label, value,
}: {
  icon: React.ElementType
  label: string
  value: string | number
}) {
  return (
    <div className="rounded-xl border bg-card p-5 flex flex-col gap-2">
      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
        <Icon size={12} />
        {label}
      </div>
      <p className="text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  )
}

function MetricList({ data, total }: { data: Metric[] | null; total: number }) {
  if (!data || data.length === 0)
    return <p className="text-xs text-muted-foreground py-2">Sem dados</p>

  const max = data[0]?.y || 1

  return (
    <ul className="space-y-2.5">
      {data.map((item) => {
        const pct = Math.round((item.y / max) * 100)
        const share = total ? `${Math.round((item.y / total) * 100)}%` : ''
        return (
          <li key={item.x}>
            <div className="flex justify-between mb-1 text-sm">
              <span className="truncate max-w-[65%] text-foreground">
                {item.x || '(direto)'}
              </span>
              <span className="text-muted-foreground tabular-nums text-xs">
                {item.y.toLocaleString()}
                {share && <span className="ml-1.5 opacity-50">{share}</span>}
              </span>
            </div>
            <div className="h-1 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-blue-500 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

const chartConfig = {
  Visitantes: { label: 'Visitantes', color: '#3b82f6' },
}

function AreaChartSection({ data, rangeDays }: {
  data: { pageviews: { x: string; y: number }[]; sessions: { x: string; y: number }[] }
  rangeDays: number
}) {
  const slots = generateSlots(rangeDays)
  const merged = slots.map((slot) => {
    const found = data.sessions.find((s) => matchSlot(s.x, slot, rangeDays))
    return { date: slot, Visitantes: found?.y ?? 0 }
  })

  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-xs text-muted-foreground mb-4">Visitantes e visualizações</p>
      <ChartContainer config={chartConfig} className="h-[200px] w-full">
        <BarChart data={merged} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(d) => fmtDate(d, rangeDays)}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11 }}
            interval="preserveStartEnd"
          />
          <YAxis axisLine={false} tickLine={false} allowDecimals={false} tick={{ fontSize: 11 }} />
          <ChartTooltip
            content={<ChartTooltipContent />}
            labelFormatter={(d) => fmtDate(d, rangeDays)}
            cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
          />
          <Bar dataKey="Visitantes" fill="var(--color-Visitantes)" radius={[4, 4, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}

export default function AnalyticsDashboard({ stats, pageviews, active, browsers, os, devices, countries, regions, cities, umamiUrl }: Props) {
  const router = useRouter()
  const [rangeDays, setRangeDays] = useState(1)
  const [isPending, startTransition] = useTransition()

  function handleRangeChange(days: number) {
    setRangeDays(days)
    startTransition(() => {
      router.push(`?range=${days}`)
    })
  }

  // A API do Umami Cloud só existe nos planos pagos: sem dados, leva direto ao painel deles
  if (!stats) {
    return (
      <div>
        <h1 className="text-2xl font-medium mb-6">Analytics</h1>
        <div className="rounded-lg border bg-card p-8 max-w-lg flex flex-col items-start gap-4">
          <p className="text-sm text-muted-foreground">
            As visitas do portfólio são registradas no Umami. Abra o painel deles para ver visitantes, páginas e origens.
          </p>
          <Button asChild>
            <a href={umamiUrl} target="_blank" rel="noopener noreferrer">
              Abrir no Umami <ExternalLink size={14} />
            </a>
          </Button>
        </div>
      </div>
    )
  }

  const totalVisitors = stats.visitors

  return (
    <div className="analytics-theme">
      <div className="space-y-4">

        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-xl font-semibold tracking-tight">Analytics</h1>
          {active !== null && <OnlineBadge count={active?.visitors ?? 0} />}
        </div>

        <DateFilter selected={rangeDays} onChange={handleRangeChange} />

        <Separator />

        <div className={`space-y-4 ${isPending ? 'opacity-50 pointer-events-none transition-opacity' : 'transition-opacity'}`}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            <StatCard icon={Users} label="Visitantes" value={stats.visitors.toLocaleString()} />
            <StatCard icon={MousePointerClick} label="Visitas" value={stats.visits.toLocaleString()} />
            <StatCard icon={Eye} label="Visualizações" value={stats.pageviews.toLocaleString()} />
            <StatCard icon={TrendingDown} label="Taxa de rejeição" value={bounceRate(stats.bounces, stats.visits)} />
            <StatCard icon={Clock} label="Duração média" value={fmtDuration(stats.totaltime / (stats.visits || 1))} />
          </div>

          {pageviews && <AreaChartSection data={pageviews} rangeDays={rangeDays} />}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border bg-card p-5">
              <p className="text-xs text-muted-foreground mb-3">Localização</p>
              <Tabs defaultValue="countries">
                <TabsList className="mb-4 h-8">
                  <TabsTrigger value="countries" className="text-xs h-7">Países</TabsTrigger>
                  <TabsTrigger value="regions" className="text-xs h-7">Regiões</TabsTrigger>
                  <TabsTrigger value="cities" className="text-xs h-7">Cidades</TabsTrigger>
                </TabsList>
                <TabsContent value="countries"><MetricList data={countries} total={totalVisitors} /></TabsContent>
                <TabsContent value="regions"><MetricList data={regions} total={totalVisitors} /></TabsContent>
                <TabsContent value="cities"><MetricList data={cities} total={totalVisitors} /></TabsContent>
              </Tabs>
            </div>

            <div className="rounded-xl border bg-card p-5">
              <p className="text-xs text-muted-foreground mb-3">Ambiente</p>
              <Tabs defaultValue="browsers">
                <TabsList className="mb-4 h-8">
                  <TabsTrigger value="browsers" className="text-xs h-7">Navegadores</TabsTrigger>
                  <TabsTrigger value="os" className="text-xs h-7">SO</TabsTrigger>
                  <TabsTrigger value="devices" className="text-xs h-7">Dispositivos</TabsTrigger>
                </TabsList>
                <TabsContent value="browsers"><MetricList data={browsers} total={totalVisitors} /></TabsContent>
                <TabsContent value="os"><MetricList data={os} total={totalVisitors} /></TabsContent>
                <TabsContent value="devices"><MetricList data={devices} total={totalVisitors} /></TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}