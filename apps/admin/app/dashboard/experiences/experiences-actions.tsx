'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import type { Experience } from '@portfolio/types'

type Props = {
  experience?: Experience
}

const empty = {
  role: '',
  company: '',
  period: '',
  description: '',
  order_index: 0,
}

export default function ExperiencesActions({ experience }: Props) {
  const [open, setOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Omit<Experience, 'id'>>(experience ?? empty)
  const isEditing = !!experience

  async function handleSave() {
    setLoading(true)
    const supabase = createClient()

    const { error } = isEditing
      ? await supabase.from('experiences').update(form).eq('id', experience.id)
      : await supabase.from('experiences').insert(form)

    setLoading(false)
    if (error) { toast.error('Erro ao salvar experiência'); return }

    toast.success(isEditing ? 'Experiência atualizada!' : 'Experiência criada!')
    setOpen(false)
    window.location.reload()
  }

  async function handleDelete() {
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.from('experiences').delete().eq('id', experience!.id)
    setLoading(false)
    if (error) { toast.error('Erro ao deletar experiência'); return }

    toast.success('Experiência deletada!')
    setDeleteOpen(false)
    window.location.reload()
  }

  return (
    <>
      {!isEditing ? (
        <Button onClick={() => { setForm(empty); setOpen(true) }}>Nova experiência</Button>
      ) : (
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" size="sm" onClick={() => { setForm(experience); setOpen(true) }}>Editar</Button>
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteOpen(true)}>Deletar</Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Editar experiência' : 'Nova experiência'}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Cargo</Label>
              <Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Empresa</Label>
              <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              <p className="text-xs text-muted-foreground">Itens com a mesma empresa ficam agrupados no site. Ex: Freelance.</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Período</Label>
              <Input value={form.period} placeholder="Ex: Jan 2023 - Dez 2023" onChange={(e) => setForm({ ...form, period: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Descrição</Label>
              <Textarea value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Ordem</Label>
              <Input type="number" value={form.order_index ?? 0} onChange={(e) => setForm({ ...form, order_index: Number(e.target.value) })} />
              <p className="text-xs text-muted-foreground">O menor número aparece primeiro no site.</p>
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
          <DialogHeader><DialogTitle>Deletar experiência</DialogTitle></DialogHeader>
          <p className="text-muted-foreground text-sm">
            Tem certeza que deseja deletar <strong>{experience?.role}</strong> na <strong>{experience?.company}</strong>?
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