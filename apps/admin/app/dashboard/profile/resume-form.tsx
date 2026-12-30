'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

// O site lê esta mesma pasta em apps/web/lib/resume.ts e usa o arquivo mais novo
const FOLDER = 'curriculo'
const MAX_BYTES = 5 * 1024 * 1024

type Props = {
  current: { url: string; sentAt: string } | null
}

export default function ResumeForm({ current }: Props) {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [inputKey, setInputKey] = useState(0)
  const [loading, setLoading] = useState(false)

  async function handleSave() {
    if (!file) return
    if (file.type !== 'application/pdf') { toast.error('Envie o currículo em PDF'); return }
    if (file.size > MAX_BYTES) { toast.error('O PDF deve ter no máximo 5 MB'); return }

    setLoading(true)
    const bucket = createClient().storage.from('certificates')
    const name = `${Date.now()}.pdf`
    const { error } = await bucket.upload(`${FOLDER}/${name}`, file, { contentType: 'application/pdf' })

    if (error) {
      setLoading(false)
      toast.error('Erro ao enviar o currículo')
      return
    }

    // O novo já está no ar, então só agora apaga os antigos
    const { data: files } = await bucket.list(FOLDER)
    const old = (files ?? []).filter((f) => f.name.endsWith('.pdf') && f.name !== name).map((f) => `${FOLDER}/${f.name}`)
    if (old.length) await bucket.remove(old)

    setLoading(false)
    setFile(null)
    setInputKey((k) => k + 1)
    toast.success('Currículo atualizado!')
    router.refresh()
  }

  return (
    <Card className="max-w-2xl mb-6">
      <CardHeader>
        <CardTitle className="text-base">Currículo</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="resume">Arquivo em PDF</Label>
          <Input key={inputKey} id="resume" type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          <p className="text-xs text-muted-foreground">
            {current
              ? <>Enviado em {current.sentAt}. <a href={current.url} target="_blank" rel="noopener noreferrer" className="underline">Ver o atual</a></>
              : 'Nenhum enviado por aqui ainda. O site mostra o currículo antigo.'}
          </p>
        </div>
        <Button onClick={handleSave} disabled={!file || loading} className="w-fit">
          {loading ? 'Enviando...' : 'Salvar currículo'}
        </Button>
      </CardContent>
    </Card>
  )
}
