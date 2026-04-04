import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function DashboardPage() {
  const supabase = await createClient()

  const [
    { count: projectsCount },
    { count: formationsCount },
    { count: experiencesCount },
    { count: servicesCount },
  ] = await Promise.all([
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('formations').select('*', { count: 'exact', head: true }),
    supabase.from('experiences').select('*', { count: 'exact', head: true }),
    supabase.from('services').select('*', { count: 'exact', head: true }),
  ])

  const cards = [
    { title: 'Projetos', count: projectsCount ?? 0 },
    { title: 'Formações', count: formationsCount ?? 0 },
    { title: 'Experiências', count: experiencesCount ?? 0 },
    { title: 'Serviços', count: servicesCount ?? 0 },
  ]

  return (
    <div>
      <h1 className="text-2xl font-medium mb-6">Visão geral</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-medium">{card.count}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}