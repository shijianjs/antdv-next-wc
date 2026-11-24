import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { placementItems } from './shared'
import './dropdown-demo.css'

const code = `const dropdown = create('antdwc-dropdown', element => {
  element.open = true
  element.menu = { items: [
    { key: '1', label: '1st menu item' },
    { key: '2', label: '2nd menu item' },
    { key: '3', label: '3rd menu item' },
  ] }
  element.styles = {
    root: { border: '2px solid #1677ff', borderRadius: '8px' },
    item: { background: '#e6f4ff', padding: '8px 12px' },
    itemTitle: { color: '#0958d9', fontWeight: 600 },
  }
  element.append(create('span', anchor => {
    anchor.textContent = 'Semantic panel anchor'
  }))
})

const legend = create('div', element => {
  element.className = 'dropdown-demo-legend'
  for (const [name, color] of [
    ['root', '#1677ff'],
    ['item', '#e6f4ff'],
    ['itemTitle', '#0958d9'],
  ]) {
    const item = create('span', label => {
      label.textContent = name
      const swatch = create('i', dot => {
        dot.className = 'dropdown-demo-swatch'
        dot.style.background = color
      })
      label.prepend(swatch)
    })
    element.append(item)
  }
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(dropdown, legend)
})`

/** Semantic style hooks with an always-open panel and legend. */
export const semanticDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: '_semantic',
  title: '语义化结构',
  description: 'open=true 固定面板，styles.root / item / itemTitle 着色；下方图例对应三个语义槽位。',
  code,
  render: () => {
    const dropdown = create('antdwc-dropdown', (element) => {
      element.open = true
      element.menu = {items: placementItems}
      element.styles = {
        root: {border: '2px solid #1677ff', borderRadius: '8px'},
        item: {background: '#e6f4ff', padding: '8px 12px'},
        itemTitle: {color: '#0958d9', fontWeight: 600},
      }
      const anchor = create('span', (node) => {
        node.textContent = 'Semantic panel anchor'
      })
      element.append(anchor)
    })
    const legend = create('div', (element) => {
      element.className = 'dropdown-demo-legend'
      const parts: [string, string][] = [
        ['root', '#1677ff'],
        ['item', '#e6f4ff'],
        ['itemTitle', '#0958d9'],
      ]
      for (const [name, color] of parts) {
        const item = create('span', (label) => {
          label.textContent = name
          const swatch = create('i', (dot) => {
            dot.className = 'dropdown-demo-swatch'
            dot.style.background = color
          })
          label.prepend(swatch)
        })
        element.append(item)
      }
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(dropdown, legend)
    })
  },
}
