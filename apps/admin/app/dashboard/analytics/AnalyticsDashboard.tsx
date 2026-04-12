'use client'

import { useState, useEffect, useRef } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import {
  Users, Eye, MousePointerClick, TrendingDown, Clock,
} from 'lucide-react'
import ptLocale from 'i18n-iso-countries/langs/pt.json'
import isoCountries from 'i18n-iso-countries'
isoCountries.registerLocale(ptLocale)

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

function fmtDate(d: unknown) {
  try { return format(parseISO(String(d)), 'dd/MM', { locale: ptBR }) }
  catch { return String(d ?? '') }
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
            'text-xs px-3 py-1.5 rounded-full border transition-colors',
            selected === opt.days
              ? 'bg-foreground text-background border-foreground'
              : 'bg-card text-muted-foreground border-border hover:text-foreground',
          ].join(' ')}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

function StatCard({
  icon: Icon, label, value, delta, deltaUp,
}: {
  icon: React.ElementType
  label: string
  value: string | number
  delta?: string
  deltaUp?: boolean
}) {
  return (
    <div className="rounded-xl border bg-card p-5 flex flex-col gap-2">
      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
        <Icon size={12} />
        {label}
      </div>
      <p className="text-3xl font-semibold tracking-tight">{value}</p>
      {delta && (
        <p className={`text-xs font-medium ${deltaUp ? 'text-green-500' : 'text-red-500'}`}>
          {deltaUp ? '↑' : '↓'} {delta}
        </p>
      )}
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

function AreaChartSection({
  data,
}: {
  data: { pageviews: { x: string; y: number }[]; sessions: { x: string; y: number }[] }
}) {
  const merged = data.pageviews.map((pv) => {
    const sess = data.sessions.find((s) => s.x === pv.x)
    return { date: pv.x, Visualizações: pv.y, Visitantes: sess?.y ?? 0 }
  })

  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-xs text-muted-foreground mb-4">Visitantes e visualizações</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={merged} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gVisit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gViews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#93c5fd" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#93c5fd" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="date"
            tickFormatter={fmtDate}
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              background: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: 10,
              fontSize: 12,
            }}
            labelFormatter={fmtDate}
            cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="Visitantes"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#gVisit)"
          />
          <Area
            type="monotone"
            dataKey="Visualizações"
            stroke="#93c5fd"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            fill="url(#gViews)"
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-3">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="inline-block w-4 h-0.5 bg-blue-500 rounded" />
          Visitantes
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="inline-block w-4 h-0.5 bg-blue-300 rounded opacity-70" />
          Visualizações
        </div>
      </div>
    </div>
  )
}

function WorldMap({ countries: countriesProp }: { countries: Metric[] | null }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const countryVisitors: Record<string, number> = {}
    countriesProp?.forEach((c) => {
      const name = isoCountries.getName(c.x, 'en')
      if (name) countryVisitors[name] = c.y
    })
    const max = Math.max(...Object.values(countryVisitors), 1)

    Promise.all([
      import('d3').then((m) => m),
      import('topojson-client').then((m) => m),
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then((r) => r.json()),
    ]).then(([d3, topojson, world]) => {
      if (!ref.current) return
      const svg = d3.select(ref.current)
      svg.selectAll('*').remove()

      const width = ref.current.clientWidth || 800
      const height = 380

      svg.attr('viewBox', `0 0 ${width} ${height}`)

      const projection = d3.geoNaturalEarth1()
        .scale(width / 6.5)
        .translate([width / 2, height / 2])

      const path = d3.geoPath(projection)
      const features = (topojson.feature(world, world.objects.countries) as any).features
      const colorScale = d3.scaleSequential(d3.interpolateBlues).domain([0, max])

      svg.selectAll('path')
        .data(features)
        .join('path')
        .attr('d', (d: any) => path(d) ?? '')
        .attr('fill', (d: any) => {
          const name = d.properties?.name ?? ''
          const v = countryVisitors[name] ?? 0
          return v > 0 ? colorScale(v) : 'hsl(var(--muted))'
        })
        .attr('stroke', 'hsl(var(--border))')
        .attr('stroke-width', 0.4)
        .append('title')
        .text((d: any) => {
          const name = d.properties?.name ?? ''
          const v = countryVisitors[name] ?? 0
          return v > 0 ? `${name}: ${v} visitante(s)` : name
        })
    }).catch(console.error)
  }, [countriesProp])

  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-xs text-muted-foreground mb-4">Mapa de visitantes</p>
      <svg ref={ref} style={{ width: '100%', display: 'block', minHeight: 300 }} />
      <div className="flex items-center gap-3 mt-3">
        <span className="text-xs text-muted-foreground">0</span>
        <div
          className="h-1.5 flex-1 rounded-full"
          style={{ background: 'linear-gradient(to right, hsl(var(--muted)), #1d4ed8)' }}
        />
        <span className="text-xs text-muted-foreground">máx</span>
      </div>
    </div>
  )
}

export default function AnalyticsDashboard({
  stats, pageviews, active,
  browsers, os, devices,
  countries, regions, cities,
}: Props) {
  const [rangeDays, setRangeDays] = useState(30)
  const totalVisitors = stats?.visitors ?? 0

  return (
    <div className="analytics-theme">
      <div className="space-y-4">

        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-xl font-semibold tracking-tight">Analytics</h1>
          {active !== null && <OnlineBadge count={active?.visitors ?? 0} />}
        </div>

        <DateFilter selected={rangeDays} onChange={setRangeDays} />

        <Separator />

        {stats ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            <StatCard icon={Users} label="Visitantes" value={stats.visitors.toLocaleString()} delta="100%" deltaUp />
            <StatCard icon={MousePointerClick} label="Visitas" value={stats.visits.toLocaleString()} delta="100%" deltaUp />
            <StatCard icon={Eye} label="Visualizações" value={stats.pageviews.toLocaleString()} delta="100%" deltaUp />
            <StatCard icon={TrendingDown} label="Taxa de rejeição" value={bounceRate(stats.bounces, stats.visits)} />
            <StatCard icon={Clock} label="Duração média" value={fmtDuration(stats.totaltime / (stats.visits || 1))} />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Não foi possível carregar os dados.</p>
        )}

        {pageviews && <AreaChartSection data={pageviews} />}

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

        <WorldMap countries={countries} />

      </div>
    </div>
  )
}