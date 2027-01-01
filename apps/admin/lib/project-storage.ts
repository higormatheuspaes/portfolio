import type { createClient } from '@/lib/supabase/client'

type Client = ReturnType<typeof createClient>

const MAX_WIDTH = 1600

// Reduz a imagem e converte para WebP. Se o navegador não conseguir, vai o arquivo original.
async function shrink(file: File): Promise<Blob> {
  if (file.type === 'image/gif' || file.type === 'image/svg+xml') return file
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, MAX_WIDTH / bitmap.width)
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.88))
    return blob && blob.size < file.size ? blob : file
  } catch {
    return file
  }
}

/** Envia a imagem ao bucket de projetos e devolve o endereço público. */
export async function uploadProjectImage(supabase: Client, file: File) {
  const body = await shrink(file)
  const ext = body === file ? file.name.split('.').pop() : body.type.split('/')[1]
  const { data, error } = await supabase.storage
    .from('projects')
    .upload(`${crypto.randomUUID()}.${ext}`, body, { contentType: body.type })

  if (error) throw error
  return supabase.storage.from('projects').getPublicUrl(data.path).data.publicUrl
}

export async function removeProjectImages(supabase: Client, urls: (string | null | undefined)[]) {
  const paths = urls.map((url) => url?.split('/storage/v1/object/public/projects/')[1]).filter((path): path is string => !!path)
  if (paths.length) await supabase.storage.from('projects').remove(paths)
}
