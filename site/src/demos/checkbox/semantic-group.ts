import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './checkbox-demo.css'

const parts = ['root', 'item', 'itemIcon', 'itemLabel'] as const

const colors = {
  root: 'rgba(22, 119, 255, 0.22)',
  item: 'rgba(114, 46, 209, 0.22)',
  itemIcon: 'rgba(250, 173, 20, 0.5)',
  itemLabel: 'rgba(82, 196, 26, 0.4)',
} as const

const code = `const parts = ['root', 'item', 'itemIcon', 'itemLabel']

const legend = create('div', element => {
  element.className = 'checkbox-demo-legend'
  for (const part of parts) {
    element.append(create('span', label => {
      label.className = 'checkbox-demo-legend-item'
      const swatch = create('span', dot => {
        dot.className = 'checkbox-demo-swatch checkbox-demo-swatch-' + part
      })
      label.append(swatch, part)
    }))
  }
})

const group = create('antdwc-checkbox-group', element => {
  element.options = [
    { value: 'apple', label: 'Apple' },
    { value: 'pear', label: 'Pear' },
  ]
  element.defaultValue = ['apple']
  element.styles = {
    root: { background: 'rgba(22, 119, 255, 0.22)' },
    item: { background: 'rgba(114, 46, 209, 0.22)' },
    itemIcon: { background: 'rgba(250, 173, 20, 0.5)' },
    itemLabel: { background: 'rgba(82, 196, 26, 0.4)' },
  }
})

return create('div', element => {
  element.className = 'checkbox-demo-semantic'
  element.append(legend, group)
})`

/** Checkbox.Group has four parts: root / item / itemIcon / itemLabel. */
export const semanticGroupCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: '_semantic_group',
  title: '语义化结构（组）',
  description: '组级四个语义节点用 styles 上色，legend 标出。',
  code,
  render: () => {
    const legend = create('div', (element) => {
      element.className = 'checkbox-demo-legend'
      for (const part of parts) {
        const swatch = create('span', (dot) => {
          dot.className = `checkbox-demo-swatch checkbox-demo-swatch-${part}`
        })
        element.append(create('span', (label) => {
          label.className = 'checkbox-demo-legend-item'
          label.append(swatch, part)
        }))
      }
    })
    const group = create('antdwc-checkbox-group', (element) => {
      element.options = [
        { value: 'apple', label: 'Apple' },
        { value: 'pear', label: 'Pear' },
      ]
      element.defaultValue = ['apple']
      element.styles = {
        root: { background: colors.root },
        item: { background: colors.item },
        itemIcon: { background: colors.itemIcon },
        itemLabel: { background: colors.itemLabel },
      }
    })
    return create('div', (element) => {
      element.className = 'checkbox-demo-semantic'
      element.append(legend, group)
    })
  },
}
