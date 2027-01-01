import type { createClient } from '@/lib/supabase/server'

export type Lang = 'pt' | 'en'

const pt = {
  projects: 'Projetos',
  formations: 'Formações',
  experiences: 'Experiências',
  services: 'Serviços',
  contact: 'Contato',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  hello: (name: string) => `Olá mundo! Meu nome é ${name} e sou`,
  resume: 'Baixar currículo',
  seeProjects: 'Ver projetos',
  myWork: 'MEU TRABALHO',
  featuredProjects: 'Projetos em destaque',
  allProjects: 'ver todos os projetos →',
  allProjectsLabel: 'TODOS OS PROJETOS',
  myProjects: 'Meus projetos',
  seeProject: 'Ver projeto',
  featured: 'destaque',
  close: 'Fechar',
  images: (n: number) => `${n} imagens`,
  projectImages: 'Imagens do projeto',
  previousImage: 'Imagem anterior',
  nextImage: 'Próxima imagem',
  goToImage: (n: number) => `Ver imagem ${n}`,
  enlarge: 'Ampliar',
  exitFullscreen: 'Sair da tela cheia',
  whatItIs: 'O QUE É',
  whatWasDone: 'O QUE FOI FEITO',
  technologies: 'TECNOLOGIAS',
  githubActivity: 'ATIVIDADE NO GITHUB',
  contributions: (n: number) => `${n} contribuições no último ano`,
  contributionsOn: (n: number, date: string) => `${n} contribuições em ${date}`,
  githubProfile: 'ver perfil no GitHub →',
  less: 'menos',
  more: 'mais',
  githubNote: 'Projetos pessoais. O trabalho na SCI fica em outra conta.',
  education: 'Minha trajetória acadêmica',
  allFormations: 'ver todas as formações →',
  allFormationsLabel: 'TODAS AS FORMAÇÕES',
  certificate: 'ver certificado',
  expected: (year: number) => `conclusão prevista para ${year}`,
  whereIWorked: 'Onde já trabalhei',
  whatIDo: 'O que eu faço',
  likedMyWork: 'Gostou do meu trabalho?',
  getInTouch: 'Entre em contato ou me encontre nas redes sociais',
  madeWith: 'Feito com Next.js e Supabase',
}

const en: typeof pt = {
  projects: 'Projects',
  formations: 'Education',
  experiences: 'Experience',
  services: 'Services',
  contact: 'Contact',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  hello: (name) => `Hello world! My name is ${name} and I'm a`,
  resume: 'Download résumé (in Portuguese)',
  seeProjects: 'View projects',
  myWork: 'MY WORK',
  featuredProjects: 'Featured projects',
  allProjects: 'view all projects →',
  allProjectsLabel: 'ALL PROJECTS',
  myProjects: 'My projects',
  seeProject: 'View project',
  featured: 'featured',
  close: 'Close',
  images: (n) => `${n} images`,
  projectImages: 'Project images',
  previousImage: 'Previous image',
  nextImage: 'Next image',
  goToImage: (n) => `View image ${n}`,
  enlarge: 'Enlarge',
  exitFullscreen: 'Exit full screen',
  whatItIs: 'WHAT IT IS',
  whatWasDone: 'WHAT I BUILT',
  technologies: 'TECHNOLOGIES',
  githubActivity: 'GITHUB ACTIVITY',
  contributions: (n) => `${n} contributions in the last year`,
  contributionsOn: (n, date) => `${n} contributions on ${date}`,
  githubProfile: 'view GitHub profile →',
  less: 'less',
  more: 'more',
  githubNote: 'Personal projects. My work at SCI lives in another account.',
  education: 'My education',
  allFormations: 'view all education →',
  allFormationsLabel: 'ALL EDUCATION',
  certificate: 'view certificate',
  expected: (year) => `expected ${year}`,
  whereIWorked: "Where I've worked",
  whatIDo: 'What I do',
  likedMyWork: 'Like what you see?',
  getInTouch: 'Get in touch or find me online',
  madeWith: 'Built with Next.js and Supabase',
}

export const UI = { pt, en }

export const langPath = (lang: Lang, path: string) => (lang === 'en' ? `/en${path === '/' ? '' : path}` : path)

// O mesmo endereço no outro idioma: /projects <-> /en/projects
export const switchPath = (path: string) => (/^\/en(\/|$)/.test(path) ? path.slice(3) || '/' : langPath('en', path))

const clean = (text: string) => text.replace(/\r\n/g, '\n').trim()

/** Traduz os campos vindos do painel. Sem tradução cadastrada, mantém o texto em português. */
export async function getTranslator(supabase: Awaited<ReturnType<typeof createClient>>, lang: Lang) {
  const { data } = lang === 'en' ? await supabase.from('translations').select('pt, en') : { data: null }
  const known = new Map((data ?? []).map((row: { pt: string; en: string }) => [clean(row.pt), row.en]))

  return <T extends object>(row: T, fields: (keyof T)[]): T => {
    const copy = { ...row }
    for (const field of fields) {
      const text = row[field]
      if (typeof text === 'string') copy[field] = (known.get(clean(text)) || text) as T[keyof T]
    }
    return copy
  }
}

const MONTHS: Record<string, string> = { jan: 'Jan', fev: 'Feb', mar: 'Mar', abr: 'Apr', mai: 'May', jun: 'Jun', jul: 'Jul', ago: 'Aug', set: 'Sep', out: 'Oct', nov: 'Nov', dez: 'Dec' }

/** "FEV 2026 - ATUAL" vira "fev 2026 – atual" ou "Feb 2026 – Present". */
export function formatPeriod(period: string, lang: Lang) {
  const text = period.toLowerCase().replace(/\s+-\s+/g, ' – ')
  if (lang === 'pt') return text
  return text.replace(/\p{L}+/gu, (word) => MONTHS[word] ?? (/^(atual|presente|hoje)$/.test(word) ? 'Present' : word))
}

// Curso com ano de conclusão no futuro ainda está em andamento
export const formationYear = (year: number, lang: Lang) => (year > new Date().getFullYear() ? UI[lang].expected(year) : String(year))
