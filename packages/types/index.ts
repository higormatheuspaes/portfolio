export type Project = {
  id: string
  title: string
  description: string
  features: string | null
  stack: string | null
  image_url: string
  url_github: string
  url_live: string
  featured: boolean
  order_index: number
}

export type ProjectImage = {
  id: string
  project_id: string
  url: string
  caption: string | null
  order_index: number
}

export type Formation = {
  id: string
  title: string
  institution: string
  year: number
  certificate_url: string
}

export type Experience = {
  id: string
  role: string
  company: string
  period: string
  description: string
  order_index: number
}