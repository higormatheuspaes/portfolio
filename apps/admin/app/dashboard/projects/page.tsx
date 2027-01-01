import { createClient } from '@/lib/supabase/server'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import ProjectsActions from './project-actions'

export default async function ProjectsPage() {
  const supabase = await createClient()
  const [{ data: projects }, { data: images }] = await Promise.all([
    supabase.from('projects').select('*').order('order_index'),
    supabase.from('project_images').select('*').order('order_index'),
  ])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-medium">Projetos</h1>
        <ProjectsActions />
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Ordem</TableHead>
              <TableHead>Título</TableHead>
              <TableHead className="hidden md:table-cell">O que é</TableHead>
              <TableHead className="hidden lg:table-cell">Tecnologias</TableHead>
              <TableHead>Destaque</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!projects?.length && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  Nenhum projeto cadastrado ainda.
                </TableCell>
              </TableRow>
            )}
            {projects?.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="text-muted-foreground">{project.order_index}</TableCell>
                <TableCell className="font-medium">{project.title}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground max-w-xs truncate">
                  {project.description}
                </TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground max-w-xs truncate">
                  {project.stack}
                </TableCell>
                <TableCell>
                  {project.featured ? (
                    <Badge>Destaque</Badge>
                  ) : (
                    <Badge variant="outline">Normal</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <ProjectsActions project={project} images={images?.filter((image) => image.project_id === project.id)} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}