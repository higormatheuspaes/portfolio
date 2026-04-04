import { createClient } from '@/lib/supabase/server'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import ContactActions from './contact-actions'

export default async function ContactPage() {
  const supabase = await createClient()
  const { data: links } = await supabase.from('contact_links').select('*').order('order_index')

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-medium">Contato</h1>
        <ContactActions />
      </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Plataforma</TableHead>
              <TableHead className="hidden md:table-cell">URL</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!links?.length && (
              <TableRow>
                <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                  Nenhum link cadastrado ainda.
                </TableCell>
              </TableRow>
            )}
            {links?.map((link) => (
              <TableRow key={link.id}>
                <TableCell className="font-medium">{link.platform}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground max-w-xs truncate">{link.url}</TableCell>
                <TableCell className="text-right">
                  <ContactActions link={link} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}