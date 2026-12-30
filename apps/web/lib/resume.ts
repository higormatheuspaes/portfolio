import type { createClient } from '@/lib/supabase/server'

// Usado enquanto nenhum currículo foi enviado pelo painel
const FALLBACK = 'https://ttlvbgujojtbukvrkeeg.supabase.co/storage/v1/object/public/resume/Higor_Matheus_Paes_CV.docx.pdf'

// O painel salva em certificates/curriculo com a data de envio no nome, então o maior nome é o mais novo
export async function getResumeUrl(supabase: Awaited<ReturnType<typeof createClient>>) {
  const bucket = supabase.storage.from('certificates')
  const { data } = await bucket.list('curriculo', { sortBy: { column: 'name', order: 'desc' } })
  const latest = data?.find((file) => /^\d+\.pdf$/.test(file.name))
  if (!latest) return FALLBACK

  return bucket.getPublicUrl(`curriculo/${latest.name}`, { download: 'Higor_Matheus_Paes_CV.pdf' }).data.publicUrl
}
