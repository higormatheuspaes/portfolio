import { createClient } from '@/lib/supabase/server'
import Header from '@/components/sections/header'
import Hero from '@/components/sections/hero'
import Projects from '@/components/sections/projects'

export default async function Home() {
  const supabase = await createClient()

  const [
    { data: profile },
    { data: technologies },
    { data: projects },
  ] = await Promise.all([
    supabase.from('profile').select('*').single(),
    supabase.from('technologies').select('*').order('order_index'),
    supabase.from('projects').select('*').eq('featured', true).order('order_index'),
  ])

  return (
    <main>
      <Header />
      <Hero profile={profile} technologies={technologies ?? []} />
      <Projects projects={projects ?? []} />
    </main>
  )
}