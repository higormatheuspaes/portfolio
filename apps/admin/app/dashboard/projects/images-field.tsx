import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

/** `id` só existe nas imagens já salvas; `file`, só nas que ainda vão ser enviadas. */
export type GalleryImage = { key: string; id?: string; url: string; caption: string; file?: File }

type Props = { images: GalleryImage[]; onChange: (images: GalleryImage[]) => void }

export default function ImagesField({ images, onChange }: Props) {
  function add(files: FileList | null) {
    const added = Array.from(files ?? []).map((file) => ({ key: crypto.randomUUID(), url: URL.createObjectURL(file), caption: '', file }))
    onChange([...images, ...added])
  }

  function move(from: number, to: number) {
    const next = [...images]
    next.splice(to, 0, ...next.splice(from, 1))
    onChange(next)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="gallery">Imagens do carrossel</Label>
      <Input id="gallery" type="file" accept="image/*" multiple onChange={(e) => { add(e.target.files); e.target.value = '' }} />
      <p className="text-xs text-muted-foreground">Pode escolher várias de uma vez. A capa já entra como a primeira.</p>
      {images.length > 0 && (
        <ul className="flex flex-col gap-2 mt-1">
          {images.map((image, i) => (
            <li key={image.key} className="flex items-center gap-2 rounded-lg border p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.url} alt="" className="h-12 w-20 shrink-0 rounded object-cover object-top bg-muted" />
              <Input
                aria-label={`Legenda da imagem ${i + 1}`}
                placeholder="Legenda"
                value={image.caption}
                onChange={(e) => onChange(images.map((item) => (item === image ? { ...item, caption: e.target.value } : item)))}
              />
              <div className="flex shrink-0">
                <Button type="button" variant="ghost" size="icon-sm" aria-label="Mover para cima" disabled={i === 0} onClick={() => move(i, i - 1)}><ArrowUp /></Button>
                <Button type="button" variant="ghost" size="icon-sm" aria-label="Mover para baixo" disabled={i === images.length - 1} onClick={() => move(i, i + 1)}><ArrowDown /></Button>
                <Button type="button" variant="ghost" size="icon-sm" className="text-destructive" aria-label="Remover imagem" onClick={() => onChange(images.filter((item) => item !== image))}><Trash2 /></Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
