import { alertDemos } from './alert'
import { breadcrumbDemos } from './breadcrumb'
import { buttonDemos } from './button'
import { checkboxDemos } from './checkbox'
import { dividerDemos } from './divider'
import { emptyDemos } from './empty'
import { flexDemos } from './flex'
import { inputDemos } from './input'
import { rateDemos } from './rate'
import { switchDemos } from './switch'
import { timelineDemos } from './timeline'
import type { CatalogDemo, CatalogEntry } from '../docs/catalog'
import type { DemoDefinition } from '../docs/demo/types'

const demos = [
  ...alertDemos,
  ...breadcrumbDemos,
  ...buttonDemos,
  ...checkboxDemos,
  ...dividerDemos,
  ...emptyDemos,
  ...flexDemos,
  ...inputDemos,
  ...rateDemos,
  ...switchDemos,
  ...timelineDemos,
]

const byKey = new Map(demos.map((demo) => [`${demo.component}/${demo.slug}`, demo]))

export function demoFor(component: string, slug: string): DemoDefinition | undefined {
  return byKey.get(`${component}/${slug}`)
}

/** Upstream demos that have no WC implementation yet, in upstream order. */
export function missingDemos(entry: CatalogEntry): CatalogDemo[] {
  return entry.demos.filter((demo) => !byKey.has(`${entry.slug}/${demo.slug}`))
}

export const migratedDemoCount = demos.length
