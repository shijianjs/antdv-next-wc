import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './switch-demo.css'

const parts = ['root', 'content', 'indicator'] as const

const colors: Record<(typeof parts)[number], string> = {
  root: 'rgba(22, 119, 255, 0.34)',
  content: 'rgba(82, 196, 26, 0.5)',
  indicator: 'rgba(250, 173, 20, 0.85)',
}

const code = `const parts = ['root', 'content', 'indicator']

const legend = create('div', element => {
  element.className = 'switch-demo-legend'
  for (const part of parts) {
    element.append(create('span', label => {
      label.className = 'switch-demo-legend-item'
      const swatch = create('span', dot => {
        dot.className = 'switch-demo-swatch switch-demo-swatch-' + part
      })
      label.append(swatch, part)
    }))
  }
})

const toggle = create('antdwc-switch', element => {
  element.defaultChecked = true
  element.checkedChildren = 'on'
  element.unCheckedChildren = 'off'
  element.styles = {
    root: { background: 'rgba(22, 119, 255, 0.34)' },
    content: { background: 'rgba(82, 196, 26, 0.5)' },
    indicator: { background: 'rgba(250, 173, 20, 0.85)', border: '2px solid #faad14' },
  }
})

return create('div', element => {
  element.className = 'switch-demo-semantic'
  element.append(legend, toggle)
})`

/** Three semantic parts: root / content / indicator. */
export const semanticSwitchDemo: DemoDefinition = {
  component: 'switch',
  slug: '_semantic',
  title: '语义化结构',
  description: '用 styles 给 root / content / indicator 上色，legend 标出对应部分。',
  code,
  render: () => {
    const legend = create('div', (element) => {
      element.className = 'switch-demo-legend'
      for (const part of parts) {
        const swatch = create('span', (dot) => {
          dot.className = `switch-demo-swatch switch-demo-swatch-${part}`
        })
        element.append(create('span', (label) => {
          label.className = 'switch-demo-legend-item'
          label.append(swatch, part)
        }))
      }
    })
    const toggle = create('antdwc-switch', (element) => {
      element.defaultChecked = true
          element.checkedChildren = 'on'
      element.unCheckedChildren = 'off'
      element.styles = {
        root: { background: colors.root },
        content: { background: colors.content },
        indicator: { background: colors.indicator, border: '2px solid #faad14' },
      }
    })
    return create('div', (element) => {
      element.className = 'switch-demo-semantic'
      element.append(legend, toggle)
    })
  },
}


