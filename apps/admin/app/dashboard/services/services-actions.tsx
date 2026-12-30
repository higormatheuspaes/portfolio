'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

type Service = {
  id: string
  title: string
  description: string
  icon: string
  order_index: number
}

type Props = {
  service?: Service
}

const empty = { title: '', description: '', icon: '', order_index: 0 }

// Os nomes precisam ser os mesmos do mapa de ícones em apps/web/components/sections/services.tsx
const icons = [
  { value: '', label: 'Sem ícone' },
  { value: 'monitor', label: 'Monitor' },
  { value: 'layers', label: 'Camadas' },
  { value: 'workflow', label: 'Fluxo' },
  { value: 'wrench', label: 'Ferramenta' },
  { value: 'code', label: 'Código' },
  { value: 'server', label: 'Servidor' },
  { value: 'database', label: 'Banco de dados' },
  { value: 'smartphone', label: 'Celular' },
]

export default function ServicesActions({ service }: Props) {
  const [open, setOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Omit<Service, 'id'>>(service ?? empty)
  const isEditing = !!service

  async function handleSave() {
    setLoading(true)
    const supabase = createClient()
    const { error } = isEditing
      ? await supabase.from('services').update(form).eq('id', service.id)
      : await supabase.from('services').insert(form)
    setLoading(false)
    if (error) { toast.error('Erro ao salvar serviço'); return }
    toast.success(isEditing ? 'Serviço atualizado!' : 'Serviço criado!')
    setOpen(false)
    window.location.reload()
  }

  async function handleDelete() {
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.from('services').delete().eq('id', service!.id)
    setLoading(false)
    if (error) { toast.error('Erro ao deletar serviço'); return }
    toast.success('Serviço deletado!')
    setDeleteOpen(false)
    window.location.reload()
  }

  return (
    <>
      {!isEditing ? (
        <Button onClick={() => { setForm(empty); setOpen(true) }}>Novo serviço</Button>
      ) : (
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" size="sm" onClick={() => { setForm(service); setOpen(true) }}>Editar</Button>
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteOpen(true)}>Deletar</Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Editar serviço' : 'Novo serviço'}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Título</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Descrição</Label>
              <Textarea value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="service-icon">Ícone</Label>
              <select id="service-icon" value={form.icon ?? ''} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="h-9 rounded-md border border-input bg-card px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {icons.map((icon) => <option key={icon.value} value={icon.value}>{icon.label}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="service-order">Ordem</Label>
              <Input id="service-order" type="number" value={form.order_index ?? 0} onChange={(e) => setForm({ ...form, order_index: Number(e.target.value) })} />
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
          <DialogHeader><DialogTitle>Deletar serviço</DialogTitle></DialogHeader>
          <p className="text-muted-foreground text-sm">Tem certeza que deseja deletar <strong>{service?.title}</strong>?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={loading}>{loading ? 'Deletando...' : 'Deletar'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}