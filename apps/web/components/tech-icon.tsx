// Importar só os ícones usados: "import * as" coloca a biblioteca inteira (~5 MB) no bundle.
import {
  siBootstrap, siCss, siDocker, siExpress, siFlutter, siGit, siGithub, siGithubactions, siGo, siHtml5,
  siJavascript, siLaravel, siLivewire, siMongodb, siMysql, siNextdotjs, siNodedotjs, siOpenjdk, siPhp,
  siPostgresql, siPython, siReact, siRedis, siSelenium, siShadcnui, siSpring, siSpringboot, siSqlite,
  siSupabase, siTailwindcss, siTypescript, siVercel, siVuedotjs,
} from 'simple-icons'

type Icon = { path: string; hex: string }

// Chave: nome em minúsculas, só letras e números. Para um ícone novo, importe acima e adicione aqui.
const ICONS: Record<string, Icon> = {
  bootstrap: siBootstrap, css: siCss, css3: siCss, docker: siDocker, express: siExpress, expressjs: siExpress,
  flutter: siFlutter, git: siGit, github: siGithub, githubactions: siGithubactions, go: siGo, golang: siGo,
  html: siHtml5, html5: siHtml5, java: siOpenjdk, javascript: siJavascript, laravel: siLaravel,
  livewire: siLivewire, mongodb: siMongodb, mysql: siMysql, nextjs: siNextdotjs, nodejs: siNodedotjs,
  php: siPhp, postgresql: siPostgresql, postgres: siPostgresql, python: siPython, react: siReact,
  redis: siRedis, selenium: siSelenium, shadcnui: siShadcnui, spring: siSpring, springboot: siSpringboot,
  sqlite: siSqlite, supabase: siSupabase, tailwindcss: siTailwindcss, tailwind: siTailwindcss,
  typescript: siTypescript, vercel: siVercel, vue: siVuedotjs, vuejs: siVuedotjs,
}

// Marcas pretas ou quase pretas somem no fundo escuro: nesses casos usa a cor do texto.
function iconColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b < 60 ? 'var(--text)' : `#${hex}`
}

type Props = {
  name: string
  size?: number
}

export default function TechIcon({ name, size = 16 }: Props) {
  const icon = ICONS[name.toLowerCase().replace(/[^a-z0-9]/g, '')]
  if (!icon) return null

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={iconColor(icon.hex)} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}
