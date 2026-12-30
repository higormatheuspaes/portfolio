import { createClient } from '@/lib/supabase/server'
import { UI, langPath, type Lang } from '@/lib/i18n'
import HeaderNav from './header-nav'

export default async function Header({ lang }: { lang: Lang }) {
  const ui = UI[lang]
  const home = langPath(lang, '/')
  const supabase = await createClient()
  const { data: services } = await supabase.from('services').select('id').limit(1)

  // "/#secao" em vez de "#secao": o menu também aparece em /projects e /formations
  const links = [
    { label: ui.projects, href: `${home}#projects` },
    { label: ui.formations, href: `${home}#formations` },
    { label: ui.experiences, href: `${home}#experiences` },
    ...(services?.length ? [{ label: ui.services, href: `${home}#services` }] : []),
    { label: ui.contact, href: `${home}#contact` },
  ]

  return <HeaderNav links={links} lang={lang} />
}
