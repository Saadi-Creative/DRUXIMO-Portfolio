export interface ContentData {
  profile: {
    name: string
    title: string
    location: string
    experienceYears: number
    experienceStarted: number
    headshot: string | null
    email: string
    availability: string | null
    software: string[]
  }
  hero: {
    headline: string
    description: string
    primaryCta: string
    secondaryCta: string
    sample: boolean
    audioAvailable: boolean
    poster: string | null
    video: string | null
  }
  showreel: { video: string | null; poster: string | null; caption: string | null }
  projects: ProjectData[]
  reels: Array<{
    slug: string
    name: string
    video: string | null
    poster: string | null
    format: '9:16'
    sample: boolean
    source: string | null
    creator: string | null
    license: string | null
  }>
  caseStudy: {
    rawVideo: string | null
    finalVideo: string | null
    objective: string | null
    timeline: unknown[]
    explanation: string | null
  }
  services: Array<{ title: string; description: string }>
  process: Array<{ title: string; description: string }>
  clients: unknown[]
  testimonials: Array<{ name: string; location: string; context: string; quote: string }>
  metrics: unknown[]
  socialLinks: Record<string, string>
  contact: {
    formEndpoint: string | null
    calendarUrl: string | null
    email: string
    expectedResponseTime: string
    turnaroundPolicy: string
    analytics: { provider: string | null; domain: string | null }
  }
  seo: {
    title: string
    description: string
    canonicalUrl: string | null
    ogImage: string | null
  }
}

export interface ProjectData {
  slug: string
  name: string
  format: 'Long-form' | 'Short-form'
  video: string | null
  poster: string | null
  previewVideo: string | null
  role: string | null
  edited: string | null
  objective: string | null
  result: string | null
  software: string[]
  techniques: string[]
  year: number | null
  client: string | null
  sample: boolean
  source: string | null
  creator: string | null
  license: string | null
}
