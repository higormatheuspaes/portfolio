'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'

const links = [
  { href: '/dashboard', label: 'Visão geral' },
  { href: '/dashboard/profile', label: 'Perfil' },
  { href: '/dashboard/projects', label: 'Projetos' },
  { href: '/dashboard/formations', label: 'Formações' },
  { href: '/dashboard/experiences', label: 'Experiências' },
  { href: '/dashboard/services', label: 'Serviços' },
  { href: '/dashboard/contact', label: 'Contato' },
]

export default function Sidebar({ user }: { user: User }) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <aside className="w-56 min-h-screen bg-background border-r flex flex-col p-4">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center text-sm font-medium">
          {user.email?.[0].toUpperCase()}
        </div>
        <span className="text-sm font-medium">Admin</span>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3 py-2 rounded-md text-sm transition-colors ${
              pathname === link.href
                ? 'bg-secondary text-primary font-medium'
                : 'text-muted-foreground hover:bg-secondary hover:text-primary'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-secondary hover:text-primary text-left transition-colors"
      >
        Sair
      </button>
    </aside>
  )
}