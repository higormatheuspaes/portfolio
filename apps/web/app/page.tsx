import { getResumeUrl } from '@/lib/resume'
import { createClient } from '@/lib/supabase/server'
import Header from '@/components/sections/header'
import Hero from '@/components/sections/hero'
import Projects from '@/components/sections/projects'
import GithubActivity from '@/components/sections/github-activity'
import Formations from '@/components/sections/formations'
import Experiences from '@/components/sections/experiences'
import Services from '@/components/sections/services'
import Contact from '@/components/sections/contact'
import Footer from '@/components/sections/footer'
import Reveal from '@/components/reveal'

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
    resumeUrl,
  ] = await Promise.all([
    supabase.from('profile').select('*').single(),
    supabase.from('technologies').select('*').order('order_index'),
    supabase.from('projects').select('*').eq('featured', true).order('order_index'),
    supabase.from('formations').select('*').order('order_index'),
    supabase.from('experiences').select('*').order('order_index'),
    supabase.from('services').select('*').order('order_index'),
    supabase.from('contact_links').select('*').order('order_index'),
    getResumeUrl(supabase),
  ])

  return (
    <main>
      <Header />
      <Hero profile={profile} technologies={technologies ?? []} resumeUrl={resumeUrl} />
      <Reveal><Projects projects={projects ?? []} /></Reveal>
      <Reveal delay={0.3}><GithubActivity githubUrl={contactLinks?.find((l) => l.url.includes('github.com'))?.url} /></Reveal>
      <Reveal delay={0.3}><Formations formations={formations ?? []} /></Reveal>
      <Reveal delay={0.3}><Experiences experiences={experiences ?? []} /></Reveal>
      <Reveal delay={0.3}><Services services={services ?? []} /></Reveal>
      <Reveal delay={0.3}><Contact links={contactLinks ?? []} /></Reveal>
      <Footer />
    </main>
  )
}