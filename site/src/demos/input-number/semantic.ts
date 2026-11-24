import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const parts = ['root', 'prefix', 'input', 'suffix', 'actions', 'action', 'clear'] as const
const colors: Record<(typeof parts)[number], string> = {
  root: 'rgba(22, 119, 255, 0.1)',
  prefix: 'rgba(250, 173, 20, 0.45)',
  input: 'rgba(82, 196, 26, 0.25)',
  suffix: 'rgba(114, 46, 209, 0.3)',
  actions: 'rgba(255, 77, 79, 0.25)',
  action: 'rgba(19, 194, 194, 0.35)',
  clear: 'rgba(250, 84, 28, 0.45)',
}

const code = `const parts = ['root', 'prefix', 'input', 'suffix', 'actions', 'action', 'clear']
const colors = {
  root: 'rgba(22, 119, 255, 0.1)',
  prefix: 'rgba(250, 173, 20, 0.45)',
  input: 'rgba(82, 196, 26, 0.25)',
  suffix: 'rgba(114, 46, 209, 0.3)',
  actions: 'rgba(255, 77, 79, 0.25)',
  action: 'rgba(19, 194, 194, 0.35)',
  clear: 'rgba(250, 84, 28, 0.45)',
}

const legend = create('div', element => {
  element.className = 'input-number-demo-legend'
  parts.forEach(part => {
    element.append(create('span', label => {
      label.className = 'input-number-demo-legend-item'
      label.append(create('span', dot => {
        dot.className = 'input-number-demo-swatch'
        dot.style.background = colors[part]
      }), part)
    }))
  })
})

const make = mode => create('antdwc-input-number', element => {
  element.value = 100
  element.allowClear = true
  element.setAttribute('prefix', '￥')
  element.suffix = 'RMB'
  element.className = 'input-number-demo-semantic'
  if (mode) element.mode = mode
  element.styles = {
    root: {background: colors.root},
    prefix: {background: colors.prefix},
    input: {background: colors.input},
    suffix: {background: colors.suffix, marginRight: '28px'},
    actions: {background: colors.actions, opacity: 1, width: '24px'},
    action: {background: colors.action},
    clear: {background: colors.clear},
  }
})

return create('div', element => {
  element.className = 'input-number-demo-stack'
  element.append(legend, make(null), make('spinner'))
})`

/** Seven semantic parts colored independently on normal and spinner modes. */
export const semanticInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: '_semantic',
  title: '语义化结构',
  description: '用 styles 给 root / prefix / input / suffix / actions / action / clear 上色。',
  code,
  render: () => {
    const legend = create('div', (element) => {
      element.className = 'input-number-demo-legend'
      for (const part of parts) {
        element.append(create('span', (label) => {
          label.className = 'input-number-demo-legend-item'
          const dot = create('span', (swatch) => {
            swatch.className = 'input-number-demo-swatch'
            swatch.style.background = colors[part]
          })
          label.append(dot, part)
        }))
      }
    })
    const make = (mode: 'spinner' | null) => create('antdwc-input-number', (element) => {
      element.value = 100
      element.allowClear = true
      element.setAttribute('prefix', '￥')
      element.suffix = 'RMB'
      element.className = 'input-number-demo-semantic'
      if (mode) element.mode = mode
      element.styles = {
        root: { background: colors.root },
        prefix: { background: colors.prefix },
        input: { background: colors.input },
        suffix: { background: colors.suffix, marginRight: '28px' },
        actions: { background: colors.actions, opacity: 1, width: '24px' },
        action: { background: colors.action },
        clear: { background: colors.clear },
      }
    })
    return create('div', (element) => {
      element.className = 'input-number-demo-stack'
      element.append(legend, make(null), make('spinner'))
    })
  },
}
