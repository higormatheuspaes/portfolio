import { getResumeUrl } from '@/lib/resume'
import { createClient } from '@/lib/supabase/server'
import Header from '@/components/sections/header'
import Hero from '@/components/sections/hero'
import { getGalleries } from '@/lib/project-images'
import Projects from '@/components/sections/projects'
import GithubActivity from '@/components/sections/github-activity'
import Formations from '@/components/sections/formations'
import Experiences from '@/components/sections/experiences'
import Services from '@/components/sections/services'
import Contact from '@/components/sections/contact'
import Footer from '@/components/sections/footer'
import Reveal from '@/components/reveal'
import { getTranslator, type Lang } from '@/lib/i18n'

export default async function HomePage({ lang }: { lang: Lang }) {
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
    translate,
  ] = await Promise.all([
    supabase.from('profile').select('*').single(),
    supabase.from('technologies').select('*').order('order_index'),
    supabase.from('projects').select('*').eq('featured', true).order('order_index'),
    supabase.from('formations').select('*').order('order_index'),
    supabase.from('experiences').select('*').order('order_index'),
    supabase.from('services').select('*').order('order_index'),
    supabase.from('contact_links').select('*').order('order_index'),
    getResumeUrl(supabase),
    getTranslator(supabase, lang),
  ])

  const galleries = await getGalleries(supabase, translate)

  return (
    <main lang={lang === 'en' ? 'en' : undefined}>
      <Header lang={lang} />
      <Hero profile={profile && translate(profile, ['role', 'bio'])} technologies={technologies ?? []} resumeUrl={resumeUrl} lang={lang} />
      <Reveal><Projects projects={(projects ?? []).map((p) => ({ ...translate(p, ['title', 'description', 'features']), images: galleries.get(p.id) ?? [] }))} lang={lang} /></Reveal>
      <Reveal delay={0.3}><GithubActivity githubUrl={contactLinks?.find((l) => l.url.includes('github.com'))?.url} lang={lang} /></Reveal>
      <Reveal delay={0.3}><Formations formations={(formations ?? []).map((f) => translate(f, ['title', 'institution']))} lang={lang} /></Reveal>
      <Reveal delay={0.3}><Experiences experiences={(experiences ?? []).map((e) => translate(e, ['role', 'company', 'description']))} lang={lang} /></Reveal>
      <Reveal delay={0.3}><Services services={(services ?? []).map((s) => translate(s, ['title', 'description']))} lang={lang} /></Reveal>
      <Reveal delay={0.3}><Contact links={(contactLinks ?? []).map((l) => translate(l, ['platform']))} lang={lang} /></Reveal>
      <Footer lang={lang} />
    </main>
  )
}
