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
import type { Project } from '@portfolio/types'

type Props = {
  project?: Project
}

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

export default function ProjectsActions({ project }: Props) {
  const [open, setOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Omit<Project, 'id'>>(project ?? empty)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const isEditing = !!project

  async function handleSave() {
    setLoading(true)
    const supabase = createClient()

    let image_url = form.image_url

    if (imageFile) {
      if (form.image_url) {
        const oldPath = form.image_url.split('/storage/v1/object/public/projects/')[1]
        if (oldPath) {
          await supabase.storage.from('projects').remove([oldPath])
        }
      }

      const ext = imageFile.name.split('.').pop()
      const filename = `${Date.now()}.${ext}`
      const { data, error: uploadError } = await supabase.storage
        .from('projects')
        .upload(filename, imageFile)

      if (uploadError) {
        toast.error('Erro ao fazer upload da imagem')
        setLoading(false)
        return
      }

      const { data: { publicUrl } } = supabase.storage
        .from('projects')
        .getPublicUrl(data.path)

      image_url = publicUrl
    }

    const { error } = isEditing
      ? await supabase.from('projects').update({ ...form, image_url }).eq('id', project.id)
      : await supabase.from('projects').insert({ ...form, image_url })

    setLoading(false)

    if (error) {
      toast.error('Erro ao salvar projeto')
      return
    }

    toast.success(isEditing ? 'Projeto atualizado!' : 'Projeto criado!')
    setOpen(false)
    window.location.reload()
  }

  async function handleDelete() {
    setLoading(true)
    const supabase = createClient()

    if (project?.image_url) {
      const oldPath = project.image_url.split('/storage/v1/object/public/projects/')[1]
      if (oldPath) {
        await supabase.storage.from('projects').remove([oldPath])
      }
    }

    const { error } = await supabase.from('projects').delete().eq('id', project!.id)
    setLoading(false)

    if (error) {
      toast.error('Erro ao deletar projeto')
      return
    }

    toast.success('Projeto deletado!')
    setDeleteOpen(false)
    window.location.reload()
  }

  return (
    <>
      {!isEditing ? (
        <Button onClick={() => { setForm(empty); setImageFile(null); setOpen(true) }}>
          Novo projeto
        </Button>
      ) : (
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" size="sm" onClick={() => { setForm(project); setImageFile(null); setOpen(true) }}>
            Editar
          </Button>
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteOpen(true)}>
            Deletar
          </Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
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
              <Label>Imagem do projeto</Label>
              <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />
              {form.image_url && !imageFile && (
                <p className="text-xs text-muted-foreground">
                  Imagem atual: <a href={form.image_url} target="_blank" className="underline">ver</a>
                </p>
              )}
            </div>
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