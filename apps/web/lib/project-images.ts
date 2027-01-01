import type { createClient } from '@/lib/supabase/server'
import type { getTranslator } from '@/lib/i18n'
import type { Slide } from '@/components/image-carousel'

type Row = { project_id: string; url: string; caption: string | null }

/** Imagens extras de cada projeto, na ordem do painel. A capa não entra aqui. */
export async function getGalleries(
  supabase: Awaited<ReturnType<typeof createClient>>,
  translate: Awaited<ReturnType<typeof getTranslator>>,
) {
  const { data } = await supabase.from('project_images').select('project_id, url, caption').order('order_index')
  const galleries = new Map<string, Slide[]>()

  for (const row of (data ?? []) as Row[]) {
    const { url, caption } = translate(row, ['caption'])
    galleries.set(row.project_id, [...(galleries.get(row.project_id) ?? []), { url, caption }])
  }
  return galleries
}
