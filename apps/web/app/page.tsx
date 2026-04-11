import { createClient } from '@/lib/supabase/server'
import Header from '@/components/sections/header'
import Hero from '@/components/sections/hero'
import Projects from '@/components/sections/projects'
import Formations from '@/components/sections/formations'
import Experiences from '@/components/sections/experiences'
import Services from '@/components/sections/services'
import Contact from '@/components/sections/contact'
import Footer from '@/components/sections/footer'

export default async function Home() {
  const supabase = await createClient()

  const [
    { data: profile },
    { data: technologies },
    { data: projects },
    { data: formations },
    { data: experiences },
    { data: services },
    { data: contactLinks },
  ] = await Promise.all([
    supabase.from('profile').select('*').single(),
    supabase.from('technologies').select('*').order('order_index'),
    supabase.from('projects').select('*').eq('featured', true).order('order_index'),
    supabase.from('formations').select('*').order('order_index'),
    supabase.from('experiences').select('*').order('order_index'),
    supabase.from('services').select('*').order('order_index'),
    supabase.from('contact_links').select('*').order('order_index'),
  ])

  return (
    <main>
      <Header />
      <Hero profile={profile} technologies={technologies ?? []} />
      <Projects projects={projects ?? []} />
      <Formations formations={formations ?? []} />
      <Experiences experiences={experiences ?? []} />
      <Services services={services ?? []} />
      <Contact links={contactLinks ?? []} />
      <Footer />
    </main>
  )
}