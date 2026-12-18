import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

const content = contentJson as ContentData

export interface NavigationItem {
  label: string
  href: string
}

const navigationItems: NavigationItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Reels', href: '#reels' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const availableNavigationItems = navigationItems.filter((item) => {
  if (item.href === '#work') {
    return content.projects.some((project) => project.video && project.poster)
  }
  if (item.href === '#reels') {
    return content.reels.some((reel) => reel.video && reel.poster)
  }
  return true
})
