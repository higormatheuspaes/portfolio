import { createClient } from '@/lib/supabase/server'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import FormationsActions from './formations-actions'

export default async function FormationsPage() {
  const supabase = await createClient()
  const { data: formations } = await supabase
    .from('formations')
    .select('*')
    .order('order_index')

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-medium">Formações</h1>
        <FormationsActions />
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead className="hidden md:table-cell">Instituição</TableHead>
              <TableHead className="hidden md:table-cell">Ano</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!formations?.length && (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                  Nenhuma formação cadastrada ainda.
                </TableCell>
              </TableRow>
            )}
            {formations?.map((formation) => (
              <TableRow key={formation.id}>
                <TableCell className="font-medium">{formation.title}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">
                  {formation.institution}
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">
                  {formation.year}
                </TableCell>
                <TableCell className="text-right">
                  <FormationsActions formation={formation} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}