'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell,
} from 'recharts'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import {
  Users, Eye, MousePointerClick, TrendingDown, Clock,
  Radio, Globe, Monitor, Smartphone, LayoutGrid, Link2,
  Globe2,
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
  pages: Metric[] | null
  referrers: Metric[] | null
  channels: Metric[] | null
  browsers: Metric[] | null
  os: Metric[] | null
  devices: Metric[] | null
  countries: Metric[] | null
}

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

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | number }) {
  return (
    <div className="rounded-xl border bg-card p-5 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <Icon size={14} /> {label}
      </div>
      <p className="text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  )
}

function MetricTable({ title, icon: Icon, data, total }: {
  title: string; icon: React.ElementType; data: Metric[] | null; total: number
}) {
  if (!data || data.length === 0)
    return (
      <div className="rounded-xl border bg-card p-5">
        <h3 className="text-sm font-medium flex items-center gap-2 mb-4 text-muted-foreground">
          <Icon size={14} /> {title}
        </h3>
        <p className="text-xs text-muted-foreground">Sem dados</p>
      </div>
    )

  const max = data[0]?.y || 1

  return (
    <div className="rounded-xl border bg-card p-5">
      <h3 className="text-sm font-medium flex items-center gap-2 mb-4 text-muted-foreground">
        <Icon size={14} /> {title}
      </h3>
      <ul className="space-y-2">
        {data.map((item) => {
          const pct = Math.round((item.y / max) * 100)
          const share = total ? `${Math.round((item.y / total) * 100)}%` : ''
          return (
            <li key={item.x} className="text-sm">
              <div className="flex justify-between mb-1">
                <span className="truncate max-w-[70%] font-medium">{item.x || '(direto)'}</span>
                <span className="text-muted-foreground tabular-nums">
                  {item.y.toLocaleString()} {share && <span className="text-xs opacity-60">{share}</span>}
                </span>
              </div>
              <div className="h-1 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function PageviewsChart({ data }: {
  data: { pageviews: { x: string; y: number }[]; sessions: { x: string; y: number }[] }
}) {
  const merged = data.pageviews.map((pv) => {
    const sess = data.sessions.find((s) => s.x === pv.x)
    return { date: pv.x, Visualizações: pv.y, Visitantes: sess?.y ?? 0 }
  })

  const fmt = (d: unknown) => {
    try { return format(parseISO(String(d)), 'dd/MM', { locale: ptBR }) }
    catch { return String(d ?? '') }
  }

  return (
    <div className="rounded-xl border bg-card p-5">
      <h3 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
        <Eye size={14} /> Visualizações e visitantes — últimos 30 dias
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={merged} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gViews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gSessions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.2} />
              <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="date" tickFormatter={fmt}
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))',
              borderRadius: 8, fontSize: 12,
            }}
            labelFormatter={fmt}
          />
          <Area type="monotone" dataKey="Visualizações" stroke="hsl(var(--primary))"
            strokeWidth={2} fill="url(#gViews)" />
          <Area type="monotone" dataKey="Visitantes" stroke="hsl(var(--muted-foreground))"
            strokeWidth={1.5} fill="url(#gSessions)" strokeDasharray="4 2" />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-0.5 bg-primary rounded" /> Visualizações
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-0.5 bg-muted-foreground rounded opacity-60" /> Visitantes
        </span>
      </div>
    </div>
  )
}

function HorizontalBar({ data, title, icon: Icon }: { data: Metric[] | null; title: string; icon: React.ElementType }) {
  if (!data || data.length === 0) return null
  const top = data.slice(0, 6)

  return (
    <div className="rounded-xl border bg-card p-5">
      <h3 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
        <Icon size={14} /> {title}
      </h3>
      <ResponsiveContainer width="100%" height={top.length * 36 + 20}>
        <BarChart data={top} layout="vertical" margin={{ top: 0, right: 8, left: 0, bottom: 0 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="x" width={80}
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))',
              borderRadius: 8, fontSize: 12,
            }}
            cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
          />
          <Bar dataKey="y" name="Visitantes" radius={[0, 4, 4, 0]}>
            {top.map((_, i) => (
              <Cell key={i} fill={`hsl(var(--primary) / ${1 - i * 0.12})`} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default function AnalyticsDashboard({
  stats, pageviews, active, pages, referrers,
  channels, browsers, os, devices, countries,
}: Props) {
  const totalVisitors = stats?.visitors ?? 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground text-sm mt-1">Últimos 30 dias</p>
        </div>
        {active !== null && (
          <div className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm bg-card">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="font-medium">{active.visitors}</span>
            <span className="text-muted-foreground">online agora</span>
          </div>
        )}
      </div>

      {/* Stat cards */}
      {stats ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <StatCard icon={Users} label="Visitantes únicos" value={stats.visitors.toLocaleString()} />
          <StatCard icon={Eye} label="Visualizações" value={stats.pageviews.toLocaleString()} />
          <StatCard icon={MousePointerClick} label="Visitas" value={stats.visits.toLocaleString()} />
          <StatCard icon={TrendingDown} label="Taxa de rejeição" value={bounceRate(stats.bounces, stats.visits)} />
          <StatCard icon={Clock} label="Tempo médio" value={fmtDuration(stats.totaltime / (stats.visits || 1))} />
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">Não foi possível carregar os dados.</p>
      )}

      {/* Pageviews chart */}
      {pageviews && <PageviewsChart data={pageviews} />}

      {/* Pages + Countries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricTable title="Páginas" icon={LayoutGrid} data={pages} total={totalVisitors} />
        <MetricTable title="Países" icon={Globe} data={countries} total={totalVisitors} />
      </div>

      {/* Sources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricTable title="Referrers" icon={Link2} data={referrers} total={totalVisitors} />
        <MetricTable title="Canais" icon={Radio} data={channels} total={totalVisitors} />
      </div>

      {/* Environment */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <HorizontalBar data={browsers} title="Navegadores" icon={Globe2} />
        <HorizontalBar data={os} title="Sistema operacional" icon={Monitor} />
        <HorizontalBar data={devices} title="Dispositivos" icon={Smartphone} />
      </div>
    </div>
  )
}