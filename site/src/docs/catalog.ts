import catalogData from './catalog.json'

export interface CatalogDemo {
  slug: string
  source: string
  label: string
}

export interface CatalogEntry {
  slug: string
  title: string
  subtitle: string
  description: string
  cover: string
  coverDark: string
  demoCols: number
  group: string
  groupOrder: number
  demoCount: number
  migratedDemos: string[]
  demos: CatalogDemo[]
}

export const upstreamCommit = '8a1f7f718fb5f1ffde56e8218565e1e6aad381a1'

export const catalog = catalogData.entries as CatalogEntry[]

export const catalogBySlug = new Map(catalog.map((entry) => [entry.slug, entry]))

export function upstreamDemoUrl(entry: CatalogEntry, demo: CatalogDemo): string {
  const file = demo.source.replace(/^\.\//, '')
  return `https://github.com/antdv-next/antdv-next/blob/${upstreamCommit}/docs/src/pages/components/${entry.slug}/${file}`
}

/** Components grouped in catalog order, used by the home page and sidebar. */
export function catalogGroups(): Array<{ name: string; entries: CatalogEntry[] }> {
  const groups: Array<{ name: string; entries: CatalogEntry[] }> = []
  for (const entry of catalog) {
    const last = groups.at(-1)
    if (last?.name === entry.group) last.entries.push(entry)
    else groups.push({ name: entry.group, entries: [entry] })
  }
  return groups
}
