import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './breadcrumb-demo.css'

const code = `return create('antdwc-breadcrumb', element => {
  element.items = [
    { title: '🏠', href: '' },
    { title: '👤 Application List', href: '' },
    { title: 'Application' },
  ]
  element.styles = {
    root: { background: '#e6f4ff', padding: '8px', borderRadius: '6px' },
    item: { background: '#fff1f0', padding: '2px 6px', borderRadius: '4px' },
    separator: { color: '#1677ff' },
  }
})`

const partNames = ['root', 'item', 'separator'] as const

function legend(): HTMLElement {
  const list = create('ul', (element) => {
    element.className = 'breadcrumb-demo-legend'
  })
  for (const name of partNames) {
    const item = create('li')
    item.append(
      create('span', (swatch) => {
        swatch.className = `breadcrumb-legend-${name}`
      }),
      name,
    )
    list.append(item)
  }
  return list
}

export const semanticBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / item / separator 三部分用 styles 上色。',
  code,
  render: () => {
    const crumb = create('antdwc-breadcrumb', (element) => {
      element.items = [
        { title: '🏠', href: '' },
        { title: '👤 Application List', href: '' },
        { title: 'Application' },
      ]
      element.styles = {
        root: { background: '#e6f4ff', padding: '8px', borderRadius: '6px' },
        item: { background: '#fff1f0', padding: '2px 6px', borderRadius: '4px' },
        separator: { color: '#1677ff' },
      }
    })
    const wrapper = create('div')
    wrapper.append(crumb, legend())
    return wrapper
  },
}
