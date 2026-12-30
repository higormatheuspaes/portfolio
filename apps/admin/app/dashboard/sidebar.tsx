'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import type { User } from '@supabase/supabase-js'

const links = [
  { href: '/dashboard', label: 'Visão geral' },
  { href: '/dashboard/profile', label: 'Perfil' },
  { href: '/dashboard/projects', label: 'Projetos' },
  { href: '/dashboard/formations', label: 'Formações' },
  { href: '/dashboard/experiences', label: 'Experiências' },
  { href: '/dashboard/services', label: 'Serviços' },
  { href: '/dashboard/contact', label: 'Contato' },
  { href: '/dashboard/english', label: 'Inglês' },
  { href: '/dashboard/analytics', label: 'Analytics' },
]

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center text-sm font-medium">
          H
        </div>
        <span className="text-sm font-medium">Admin</span>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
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
    </div>
  )
}

export default function Sidebar({ user }: { user: User }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:flex w-56 min-h-screen bg-card border-r flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-10 flex items-center gap-3 px-4 py-3 bg-card border-b">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-56 p-0">
            <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <span className="text-sm font-medium">Admin</span>
      </div>

      {/* Spacer mobile */}
      <div className="md:hidden h-14" />
    </>
  )
}