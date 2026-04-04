import { createClient } from '@/lib/supabase/server'
import ProfileForm from './profile-form'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: profile } = await supabase.from('profile').select('*').single()
  const { data: technologies } = await supabase.from('technologies').select('*').order('order_index')

  return (
    <div>
      <h1 className="text-2xl font-medium mb-6">Perfil</h1>
      <ProfileForm profile={profile} technologies={technologies ?? []} />
    </div>
  )
}