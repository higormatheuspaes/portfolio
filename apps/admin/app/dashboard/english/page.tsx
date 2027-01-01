import { createClient } from '@/lib/supabase/server'
import TranslationsForm, { type Group } from './translations-form'

const clean = (text: string) => text.replace(/\r\n/g, '\n').trim()

// Os mesmos campos que o site traduz em apps/web/components/pages
const SOURCES = [
  { table: 'profile', label: 'Perfil', fields: ['role', 'bio'] },
  { table: 'projects', label: 'Projetos', fields: ['title', 'description', 'features'] },
  { table: 'project_images', label: 'Legendas das imagens', fields: ['caption'] },
  { table: 'experiences', label: 'Experiências', fields: ['role', 'company', 'description'] },
  { table: 'formations', label: 'Formações', fields: ['title', 'institution'] },
  { table: 'services', label: 'Serviços', fields: ['title', 'description'] },
  { table: 'contact_links', label: 'Contato', fields: ['platform'] },
]

export default async function EnglishPage() {
  const supabase = await createClient()
  const [{ data: translations, error }, ...results] = await Promise.all([
    supabase.from('translations').select('pt, en'),
    ...SOURCES.map(({ table }) => supabase.from(table).select('*')),
  ])

  const known = new Map((translations ?? []).map((row) => [clean(row.pt), row.en as string]))
  const seen = new Set<string>()

  const groups: Group[] = SOURCES.map(({ label, fields }, i) => {
    const texts = (results[i].data ?? [])
      .flatMap((row: Record<string, unknown>) => fields.map((field) => row[field]))
      .filter((text): text is string => typeof text === 'string')
      .map(clean)
      .filter((text) => text && !seen.has(text) && seen.add(text))
    return { label, items: texts.map((pt) => ({ pt, en: known.get(pt) ?? '' })) }
  }).filter((group) => group.items.length > 0)

  return (
    <div>
      <h1 className="text-2xl font-medium mb-2">Inglês</h1>
      <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
        Traduções da versão em inglês do site. Ao mudar um texto em português, ele volta para cá sem tradução e aparece em português no site até você traduzir. Deixe vazio o que não muda, como nomes de empresas.
      </p>
      {error ? (
        <p className="text-sm text-destructive">Não foi possível carregar as traduções. Confira se a tabela translations foi criada no Supabase.</p>
      ) : (
        <TranslationsForm groups={groups} />
      )}
    </div>
  )
}
