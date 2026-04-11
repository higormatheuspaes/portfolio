'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const TECHNOLOGIES = [
  { name: 'HTML', icon: 'Html5' },
  { name: 'CSS', icon: 'Css3' },
  { name: 'JavaScript', icon: 'Javascript' },
  { name: 'TypeScript', icon: 'Typescript' },
  { name: 'React', icon: 'React' },
  { name: 'Next.js', icon: 'Nextdotjs' },
  { name: 'Vue.js', icon: 'Vuedotjs' },
  { name: 'Angular', icon: 'Angular' },
  { name: 'Svelte', icon: 'Svelte' },
  { name: 'Node.js', icon: 'Nodedotjs' },
  { name: 'Express', icon: 'Express' },
  { name: 'NestJS', icon: 'Nestjs' },
  { name: 'PHP', icon: 'Php' },
  { name: 'Laravel', icon: 'Laravel' },
  { name: 'Python', icon: 'Python' },
  { name: 'Django', icon: 'Django' },
  { name: 'FastAPI', icon: 'Fastapi' },
  { name: 'Java', icon: 'Java' },
  { name: 'Spring', icon: 'Spring' },
  { name: 'Go', icon: 'Go' },
  { name: 'Rust', icon: 'Rust' },
  { name: 'PostgreSQL', icon: 'Postgresql' },
  { name: 'MySQL', icon: 'Mysql' },
  { name: 'MongoDB', icon: 'Mongodb' },
  { name: 'Redis', icon: 'Redis' },
  { name: 'SQLite', icon: 'Sqlite' },
  { name: 'Supabase', icon: 'Supabase' },
  { name: 'Firebase', icon: 'Firebase' },
  { name: 'Prisma', icon: 'Prisma' },
  { name: 'GraphQL', icon: 'Graphql' },
  { name: 'Docker', icon: 'Docker' },
  { name: 'Kubernetes', icon: 'Kubernetes' },
  { name: 'AWS', icon: 'Amazonaws' },
  { name: 'Google Cloud', icon: 'Googlecloud' },
  { name: 'Vercel', icon: 'Vercel' },
  { name: 'Netlify', icon: 'Netlify' },
  { name: 'Git', icon: 'Git' },
  { name: 'GitHub', icon: 'Github' },
  { name: 'GitLab', icon: 'Gitlab' },
  { name: 'Linux', icon: 'Linux' },
  { name: 'Tailwind CSS', icon: 'Tailwindcss' },
  { name: 'Bootstrap', icon: 'Bootstrap' },
  { name: 'Sass', icon: 'Sass' },
  { name: 'Figma', icon: 'Figma' },
  { name: 'Jest', icon: 'Jest' },
  { name: 'Vite', icon: 'Vite' },
  { name: 'Webpack', icon: 'Webpack' },
]

type Technology = {
  id: string
  name: string
  icon: string
  order_index: number
}

type Profile = {
  id: string
  name: string
  role: string
  bio: string
  avatar_url: string
}

type Props = {
  profile: Profile | null
  technologies: Technology[]
}

export default function ProfileForm({ profile, technologies }: Props) {
  const [form, setForm] = useState({
    name: profile?.name ?? '',
    role: profile?.role ?? '',
    bio: profile?.bio ?? '',
    avatar_url: profile?.avatar_url ?? '',
  })
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [selectedTech, setSelectedTech] = useState('')

  async function handleSaveProfile() {
    setLoading(true)
    const supabase = createClient()

    let avatar_url = form.avatar_url

    if (avatarFile) {
      if (form.avatar_url) {
        const oldPath = form.avatar_url.split('/storage/v1/object/public/avatars/')[1]
        if (oldPath) await supabase.storage.from('avatars').remove([oldPath])
      }

      const ext = avatarFile.name.split('.').pop()
      const filename = `${Date.now()}.${ext}`
      const { data, error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filename, avatarFile)

      if (uploadError) {
        toast.error('Erro ao fazer upload do avatar')
        setLoading(false)
        return
      }

      const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(data.path)
      avatar_url = publicUrl
    }

    const { error } = profile
      ? await supabase.from('profile').update({ ...form, avatar_url }).eq('id', profile.id)
      : await supabase.from('profile').insert({ ...form, avatar_url })

    setLoading(false)
    if (error) { toast.error('Erro ao salvar perfil'); return }
    toast.success('Perfil salvo!')
  }

  async function handleAddTech() {
    if (!selectedTech) return
    const tech = TECHNOLOGIES.find((t) => t.name === selectedTech)
    if (!tech) return

    const supabase = createClient()
    const { error } = await supabase.from('technologies').insert({ name: tech.name, icon: tech.icon })
    if (error) { toast.error('Erro ao adicionar tecnologia'); return }
    toast.success('Tecnologia adicionada!')
    setSelectedTech('')
    window.location.reload()
  }

  async function handleDeleteTech(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from('technologies').delete().eq('id', id)
    if (error) { toast.error('Erro ao deletar tecnologia'); return }
    toast.success('Tecnologia removida!')
    window.location.reload()
  }

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Informações pessoais</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label>Nome</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Cargo / Título</Label>
            <Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Bio</Label>
            <Textarea rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Foto de perfil</Label>
            <Input type="file" accept="image/*" onChange={(e) => setAvatarFile(e.target.files?.[0] ?? null)} />
            {form.avatar_url && !avatarFile && (
              <img src={form.avatar_url} alt="Avatar" className="w-16 h-16 rounded-full object-cover" />
            )}
          </div>
          <Button onClick={handleSaveProfile} disabled={loading} className="w-fit">
            {loading ? 'Salvando...' : 'Salvar perfil'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Tecnologias</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <div key={tech.id} className="flex items-center gap-1.5 bg-secondary px-3 py-1 rounded-full text-sm">
                <span>{tech.name}</span>
                <button onClick={() => handleDeleteTech(tech.id)} className="text-muted-foreground hover:text-destructive">×</button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Select value={selectedTech} onValueChange={setSelectedTech}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Selecione uma tecnologia" />
              </SelectTrigger>
              <SelectContent>
                {TECHNOLOGIES.filter((t) => !technologies.find((tech) => tech.name === t.name)).map((t) => (
                  <SelectItem key={t.name} value={t.name}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleAddTech} variant="outline" disabled={!selectedTech}>
              Adicionar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}