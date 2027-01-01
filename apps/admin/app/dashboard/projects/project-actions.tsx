'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { removeProjectImages, uploadProjectImage } from '@/lib/project-storage'
import type { Project, ProjectImage } from '@portfolio/types'
import ImagesField, { type GalleryImage } from './images-field'

type Props = {
  project?: Project
  images?: ProjectImage[]
}

const toGallery = (images: ProjectImage[]): GalleryImage[] =>
  images.map(({ id, url, caption }) => ({ key: id, id, url, caption: caption ?? '' }))

const empty = {
  title: '',
  description: '',
  features: '',
  stack: '',
  image_url: '',
  url_github: '',
  url_live: '',
  featured: false,
  order_index: 0,
}

export default function ProjectsActions({ project, images = [] }: Props) {
  const [open, setOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Omit<Project, 'id'>>(project ?? empty)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [gallery, setGallery] = useState<GalleryImage[]>(() => toGallery(images))
  const isEditing = !!project

  function openForm() {
    setForm(project ?? empty)
    setImageFile(null)
    setGallery(toGallery(images))
    setOpen(true)
  }

  async function handleSave() {
    setLoading(true)
    const supabase = createClient()
    const uploaded: string[] = []

    const upload = async (file: File) => {
      const url = await uploadProjectImage(supabase, file)
      uploaded.push(url)
      return url
    }

    let image_url = form.image_url
    let urls: string[]
    try {
      if (imageFile) image_url = await upload(imageFile)
      urls = await Promise.all(gallery.map((image) => (image.file ? upload(image.file) : image.url)))
    } catch {
      await removeProjectImages(supabase, uploaded)
      toast.error('Erro ao fazer upload da imagem')
      setLoading(false)
      return
    }

    const values = { ...form, image_url }
    const { data: saved, error } = isEditing
      ? await supabase.from('projects').update(values).eq('id', project.id).select('id').single()
      : await supabase.from('projects').insert(values).select('id').single()

    if (error) {
      await removeProjectImages(supabase, uploaded)
      toast.error('Erro ao salvar projeto')
      setLoading(false)
      return
    }

    const removed = images.filter((image) => !gallery.some(({ id }) => id === image.id))
    const rows = gallery.map((image, i) => ({
      id: image.id ?? image.key,
      project_id: saved.id,
      url: urls[i],
      caption: image.caption.trim() || null,
      order_index: i,
    }))
    const { error: imagesError } = rows.length ? await supabase.from('project_images').upsert(rows) : { error: null }
    const { error: removeError } = removed.length && !imagesError
      ? await supabase.from('project_images').delete().in('id', removed.map(({ id }) => id))
      : { error: null }

    // Os arquivos antigos só saem do bucket depois que o banco deixou de usá-los
    if (imageFile) await removeProjectImages(supabase, [form.image_url])

    if (imagesError || removeError) {
      if (imagesError) await removeProjectImages(supabase, urls.filter((_, i) => gallery[i].file))
      toast.error('O projeto foi salvo, mas as imagens do carrossel não. Confira se a tabela project_images foi criada no Supabase.')
      // Recarrega para o formulário não ficar com dados antigos do projeto já salvo
      setOpen(false)
      setTimeout(() => window.location.reload(), 5000)
      return
    }

    await removeProjectImages(supabase, removed.map(({ url }) => url))

    setLoading(false)
    toast.success(isEditing ? 'Projeto atualizado!' : 'Projeto criado!')
    setOpen(false)
    window.location.reload()
  }

  async function handleDelete() {
    setLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from('projects').delete().eq('id', project!.id)
    setLoading(false)

    if (error) {
      toast.error('Erro ao deletar projeto')
      return
    }

    await removeProjectImages(supabase, [project?.image_url, ...images.map(({ url }) => url)])

    toast.success('Projeto deletado!')
    setDeleteOpen(false)
    window.location.reload()
  }

  return (
    <>
      {!isEditing ? (
        <Button onClick={openForm}>
          Novo projeto
        </Button>
      ) : (
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" size="sm" onClick={openForm}>
            Editar
          </Button>
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteOpen(true)}>
            Deletar
          </Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Editar projeto' : 'Novo projeto'}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Título</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>O que é</Label>
              <Textarea value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>O que foi feito</Label>
              <Textarea rows={5} placeholder="Um item por linha" value={form.features ?? ''} onChange={(e) => setForm({ ...form, features: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Tecnologias</Label>
              <Input placeholder="Next.js, Supabase, TypeScript" value={form.stack ?? ''} onChange={(e) => setForm({ ...form, stack: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Capa do projeto</Label>
              <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />
              {form.image_url && !imageFile && (
                <p className="text-xs text-muted-foreground">
                  Capa atual: <a href={form.image_url} target="_blank" className="underline">ver</a>
                </p>
              )}
            </div>
            <ImagesField images={gallery} onChange={setGallery} />
            <div className="flex flex-col gap-1.5">
              <Label>GitHub</Label>
              <Input value={form.url_github ?? ''} onChange={(e) => setForm({ ...form, url_github: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Link do projeto</Label>
              <Input value={form.url_live ?? ''} onChange={(e) => setForm({ ...form, url_live: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Ordem</Label>
              <Input type="number" value={form.order_index ?? 0} onChange={(e) => setForm({ ...form, order_index: Number(e.target.value) })} />
              <p className="text-xs text-muted-foreground">O menor número aparece primeiro no site.</p>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />
              <Label>Projeto em destaque</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button onClick={handleSave} disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deletar projeto</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            Tem certeza que deseja deletar <strong>{project?.title}</strong>? Essa ação não pode ser desfeita.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={loading}>
              {loading ? 'Deletando...' : 'Deletar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
