import { createClient } from '@/lib/supabase/server'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import ExperiencesActions from './experiences-actions'

export default async function ExperiencesPage() {
  const supabase = await createClient()
  const { data: experiences } = await supabase
    .from('experiences')
    .select('*')
    .order('order_index')

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-medium">Experiências</h1>
        <ExperiencesActions />
      </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Ordem</TableHead>
              <TableHead>Cargo</TableHead>
              <TableHead className="hidden md:table-cell">Empresa</TableHead>
              <TableHead className="hidden md:table-cell">Período</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!experiences?.length && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  Nenhuma experiência cadastrada ainda.
                </TableCell>
              </TableRow>
            )}
            {experiences?.map((experience) => (
              <TableRow key={experience.id}>
                <TableCell className="text-muted-foreground">{experience.order_index}</TableCell>
                <TableCell className="font-medium">{experience.role}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">{experience.company}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">{experience.period}</TableCell>
                <TableCell className="text-right">
                  <ExperiencesActions experience={experience} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}