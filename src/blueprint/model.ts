/**
 * Blueprint view model. Everything here is derived from ../content.ts.
 * The only hand-written data is *structure* (project order). No copy is invented here.
 */
import {
  FEATURED_PROJECTS,
  SIDE_PROJECTS,
  type FeaturedProject,
  type SideProject,
} from '../content'

export type Project = (FeaturedProject | SideProject) & { openLabel?: string }

const ALL: Project[] = [...FEATURED_PROJECTS, ...SIDE_PROJECTS]
const byId = (id: string): Project => {
  const p = ALL.find((x) => x.id === id)
  if (!p) throw new Error(`Unknown project id ${id}`)
  return p
}

/**
 * ONE ordered array drives the Projects sheet order. Change the order here, nothing else.
 * The favourite (log anomaly detection) leads, then the rest of the security work,
 * engineering, reference docs, and the client site. The archived AgentForge repo is not listed.
 */
export const PROJECT_ORDER = [
  'logdetect',
  'phishing',
  'vulntrack',
  'sniffoutpro',
  'attcklens',
  'proofhouse',
] as const

/** Reference docs and client work: listed as one compact line under the cards. */
export const ALSO_ORDER = ['ir-playbooks', 'cdp', 'ofg'] as const

export const PARTS = PROJECT_ORDER.map((id, i) => {
  const p = byId(id)
  return {
    p,
    no: `P-${String(i + 1).padStart(2, '0')}`,
    start: 'favorite' in p && !!p.favorite,
    href: p.live ?? p.href,
    linkLabel: p.openLabel ?? 'Open repo →',
  }
})

export const ALSO = ALSO_ORDER.map((id) => {
  const p = byId(id)
  return { p, href: p.live ?? p.href, linkLabel: p.openLabel ?? 'Open →' }
})

export const FEATURED = FEATURED_PROJECTS.find((p) => p.favorite) ?? FEATURED_PROJECTS[0]
export const firstSentence = (s: string) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim()

export type Level = 'proj' | 'hands' | 'acad' | 'exp'
export const LEVEL: Record<string, Level> = {
  Project: 'proj',
  'Hands-on lab': 'hands',
  'Academic writing': 'acad',
  Exposure: 'exp',
}
