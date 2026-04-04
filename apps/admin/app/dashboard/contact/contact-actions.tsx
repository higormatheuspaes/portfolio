'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

type ContactLink = {
  id: string
  platform: string
  url: string
  icon: string
}

type Props = {
  link?: ContactLink
}

const empty = { platform: '', url: '', icon: '' }

export default function ContactActions({ link }: Props) {
  const [open, setOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Omit<ContactLink, 'id'>>(link ?? empty)
  const isEditing = !!link

  async function handleSave() {
    setLoading(true)
    const supabase = createClient()
    const { error } = isEditing
      ? await supabase.from('contact_links').update(form).eq('id', link.id)
      : await supabase.from('contact_links').insert(form)
    setLoading(false)
    if (error) { toast.error('Erro ao salvar link'); return }
    toast.success(isEditing ? 'Link atualizado!' : 'Link criado!')
    setOpen(false)
    window.location.reload()
  }

  async function handleDelete() {
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.from('contact_links').delete().eq('id', link!.id)
    setLoading(false)
    if (error) { toast.error('Erro ao deletar link'); return }
    toast.success('Link deletado!')
    setDeleteOpen(false)
    window.location.reload()
  }

  return (
    <>
      {!isEditing ? (
        <Button onClick={() => { setForm(empty); setOpen(true) }}>Novo link</Button>
      ) : (
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" size="sm" onClick={() => { setForm(link); setOpen(true) }}>Editar</Button>
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteOpen(true)}>Deletar</Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Editar link' : 'Novo link'}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Plataforma</Label>
              <Input value={form.platform} placeholder="Ex: LinkedIn, GitHub, Instagram" onChange={(e) => setForm({ ...form, platform: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>URL</Label>
              <Input value={form.url} placeholder="https://..." onChange={(e) => setForm({ ...form, url: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Ícone</Label>
              <Input value={form.icon ?? ''} placeholder="Ex: linkedin, github, instagram" onChange={(e) => setForm({ ...form, icon: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button onClick={handleSave} disabled={loading}>{loading ? 'Salvando...' : 'Salvar'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Deletar link</DialogTitle></DialogHeader>
          <p className="text-muted-foreground text-sm">Tem certeza que deseja deletar o link do <strong>{link?.platform}</strong>?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={loading}>{loading ? 'Deletando...' : 'Deletar'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}