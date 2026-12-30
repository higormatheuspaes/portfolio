import { createClient } from '@/lib/supabase/server'
import ProfileForm from './profile-form'
import ResumeForm from './resume-form'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: profile } = await supabase.from('profile').select('*').single()
  const { data: technologies } = await supabase.from('technologies').select('*').order('order_index')

  // Os arquivos têm a data de envio no nome (em milissegundos), então o maior é o mais novo
  const bucket = supabase.storage.from('certificates')
  const { data: files } = await bucket.list('curriculo', { sortBy: { column: 'name', order: 'desc' } })
  const latest = files?.find((f) => /^\d+\.pdf$/.test(f.name))
  const resume = latest
    ? {
        url: bucket.getPublicUrl(`curriculo/${latest.name}`).data.publicUrl,
        sentAt: new Date(parseInt(latest.name)).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
      }
    : null

  return (
    <div>
      <h1 className="text-2xl font-medium mb-6">Perfil</h1>
      <ResumeForm current={resume} />
      <ProfileForm profile={profile} technologies={technologies ?? []} />
    </div>
  )
}