'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { createClient } from '@/lib/supabase/client'

export type Group = { label: string; items: { pt: string; en: string }[] }

export default function TranslationsForm({ groups }: { groups: Group[] }) {
  const router = useRouter()
  const [edited, setEdited] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const saved = new Map(groups.flatMap((group) => group.items.map((item) => [item.pt, item.en])))
  const changes = Object.entries(edited).filter(([pt, en]) => en.trim() !== saved.get(pt))

  async function handleSave() {
    setLoading(true)
    const { error } = await createClient()
      .from('translations')
      .upsert(changes.map(([pt, en]) => ({ pt, en: en.trim() })), { onConflict: 'pt_md5' })
    setLoading(false)

    if (error) { toast.error('Erro ao salvar as traduções'); return }
    toast.success('Traduções salvas!')
    setEdited({})
    router.refresh()
  }

  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      {groups.map((group) => (
        <Card key={group.label}>
          <CardHeader>
            <CardTitle className="text-base">{group.label}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            {group.items.map(({ pt, en }) => (
              <div key={pt} className="grid gap-3 md:grid-cols-2">
                <p className="text-sm text-muted-foreground whitespace-pre-line break-words">{pt}</p>
                <div className="flex flex-col gap-1.5">
                  <Textarea
                    aria-label={`Inglês de: ${pt.slice(0, 60)}`}
                    lang="en"
                    rows={Math.min(10, Math.ceil(pt.length / 60) + pt.split('\n').length - 1)}
                    value={edited[pt] ?? en}
                    onChange={(e) => setEdited({ ...edited, [pt]: e.target.value })}
                  />
                  {!en && <Badge variant="outline" className="w-fit">Sem tradução</Badge>}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
      <div className="sticky bottom-4 flex justify-end">
        <Button onClick={handleSave} disabled={loading || changes.length === 0}>
          {loading ? 'Salvando...' : `Salvar traduções${changes.length ? ` (${changes.length})` : ''}`}
        </Button>
      </div>
    </div>
  )
}
