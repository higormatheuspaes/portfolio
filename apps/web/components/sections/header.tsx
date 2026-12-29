import { createClient } from '@/lib/supabase/server'
import HeaderNav from './header-nav'

export default async function Header() {
  const supabase = await createClient()
  const { data: services } = await supabase.from('services').select('id').limit(1)

  // "/#secao" em vez de "#secao": o menu também aparece em /projects e /formations
  const links = [
    { label: 'Projetos', href: '/#projects' },
    { label: 'Formações', href: '/#formations' },
    { label: 'Experiências', href: '/#experiences' },
    ...(services?.length ? [{ label: 'Serviços', href: '/#services' }] : []),
    { label: 'Contato', href: '/#contact' },
  ]

  return <HeaderNav links={links} />
}
