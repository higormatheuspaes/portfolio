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
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import type { Formation } from '@portfolio/types'

type Props = {
  formation?: Formation
}

const empty = {
  title: '',
  institution: '',
  year: new Date().getFullYear(),
  certificate_url: '',
}

export default function FormationsActions({ formation }: Props) {
  const [open, setOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Omit<Formation, 'id'>>(formation ?? empty)
  const [file, setFile] = useState<File | null>(null)
  const isEditing = !!formation

  async function handleSave() {
    setLoading(true)
    const supabase = createClient()

    let certificate_url = form.certificate_url

    if (file) {
      if (form.certificate_url) {
        const oldPath = form.certificate_url.split('/storage/v1/object/public/certificates/')[1]
        if (oldPath) {
          await supabase.storage.from('certificates').remove([oldPath])
        }
      }

      const ext = file.name.split('.').pop()
      const filename = `${Date.now()}.${ext}`
      const { data, error: uploadError } = await supabase.storage
        .from('certificates')
        .upload(filename, file)

      if (uploadError) {
        toast.error('Erro ao fazer upload do certificado')
        setLoading(false)
        return
      }

      const { data: { publicUrl } } = supabase.storage
        .from('certificates')
        .getPublicUrl(data.path)

      certificate_url = publicUrl
    }

    const { error } = isEditing
      ? await supabase.from('formations').update({ ...form, certificate_url }).eq('id', formation.id)
      : await supabase.from('formations').insert({ ...form, certificate_url })

    setLoading(false)

    if (error) {
      toast.error('Erro ao salvar formação')
      return
    }

    toast.success(isEditing ? 'Formação atualizada!' : 'Formação criada!')
    setOpen(false)
    window.location.reload()
  }

  async function handleDelete() {
    setLoading(true)
    const supabase = createClient()

    if (formation?.certificate_url) {
      const oldPath = formation.certificate_url.split('/storage/v1/object/public/certificates/')[1]
      if (oldPath) {
        await supabase.storage.from('certificates').remove([oldPath])
      }
    }

    const { error } = await supabase.from('formations').delete().eq('id', formation!.id)
    setLoading(false)

    if (error) {
      toast.error('Erro ao deletar formação')
      return
    }

    toast.success('Formação deletada!')
    setDeleteOpen(false)
    window.location.reload()
  }

  return (
    <>
      {!isEditing ? (
        <Button onClick={() => { setForm(empty); setFile(null); setOpen(true) }}>
          Nova formação
        </Button>
      ) : (
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" size="sm" onClick={() => { setForm(formation); setFile(null); setOpen(true) }}>
            Editar
          </Button>
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteOpen(true)}>
            Deletar
          </Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Editar formação' : 'Nova formação'}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Título</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Instituição</Label>
              <Input value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Ano</Label>
              <Input type="number" value={form.year ?? ''} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Certificado (PDF ou imagem)</Label>
              <Input type="file" accept=".pdf,image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              {form.certificate_url && !file && (
                <p className="text-xs text-muted-foreground">
                  Certificado atual: <a href={form.certificate_url} target="_blank" className="underline">ver</a>
                </p>
              )}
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
            <DialogTitle>Deletar formação</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            Tem certeza que deseja deletar <strong>{formation?.title}</strong>? Essa ação não pode ser desfeita.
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