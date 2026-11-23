import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './checkbox-demo.css'

const parts = ['root', 'icon', 'label'] as const

const colors = {
  root: 'rgba(22, 119, 255, 0.28)',
  icon: 'rgba(250, 173, 20, 0.5)',
  label: 'rgba(82, 196, 26, 0.44)',
} as const

const code = `const parts = ['root', 'icon', 'label']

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

const box = create('antdwc-checkbox', element => {
  element.defaultChecked = true
  element.styles = {
    root: { background: 'rgba(22, 119, 255, 0.28)' },
    icon: { background: 'rgba(250, 173, 20, 0.5)' },
    label: { background: 'rgba(82, 196, 26, 0.44)' },
  }
  element.append('Checkbox')
})

return create('div', element => {
  element.className = 'checkbox-demo-semantic'
  element.append(legend, box)
})`

/** Three semantic parts: root / icon / label. */
export const semanticCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: '_semantic',
  title: '语义化结构',
  description: '用 styles 给 root / icon / label 上色，legend 标出对应部分。',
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
    const box = create('antdwc-checkbox', (element) => {
      element.defaultChecked = true
      element.styles = {
        root: { background: colors.root },
        icon: { background: colors.icon },
        label: { background: colors.label },
      }
      element.append('Checkbox')
    })
    return create('div', (element) => {
      element.className = 'checkbox-demo-semantic'
      element.append(legend, box)
    })
  },
}
