import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './alert-demo.css'

const parts = ['root', 'icon', 'section', 'title', 'description', 'actions', 'close'] as const

const code = `const parts = ['root', 'icon', 'section', 'title', 'description', 'actions', 'close']

const legend = create('div', element => {
  element.className = 'alert-demo-legend'
  for (const part of parts) {
    element.append(create('span', label => {
      label.className = 'alert-demo-legend-item'
      const swatch = create('span', dot => {
        dot.className = 'alert-demo-swatch alert-demo-swatch-' + part
      })
      label.append(swatch, part)
    }))
  }
})

const alert = create('antdwc-alert', element => {
  element.type = 'info'
  element.showIcon = true
  element.closable = true
  element.description = 'Info Description Info Description Info Description Info Description'
  element.styles = {
    root: { background: 'rgba(22, 119, 255, 0.08)' },
    icon: { background: 'rgba(250, 173, 20, 0.28)' },
    section: { background: 'rgba(82, 196, 26, 0.22)' },
    title: { background: 'rgba(114, 46, 209, 0.24)' },
    description: { background: 'rgba(19, 194, 194, 0.26)' },
    actions: { background: 'rgba(235, 47, 150, 0.2)' },
    close: { background: 'rgba(255, 77, 79, 0.26)' },
  }
  element.append(
    slot('title', 'Info Text'),
    slot('action', create('antdwc-flex', flex => {
      flex.vertical = true
      flex.gap = 'small'
      flex.className = 'alert-demo-actions'
      flex.append(
        create('antdwc-button', button => {
          button.size = 'small'
          button.type = 'primary'
          button.block = true
          button.append('Accept')
        }),
        create('antdwc-button', button => {
          button.size = 'small'
          button.danger = true
          button.ghost = true
          button.block = true
          button.append('Decline')
        }),
      )
    })),
  )
})

return create('div', element => {
  element.className = 'alert-demo-semantic'
  element.append(legend, alert)
})`

/** Seven semantic parts: root / icon / section / title / description / actions / close. */
export const semanticAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: '_semantic',
  title: '语义化结构',
  description: '用 styles 给七个内部语义节点上色，legend 标出对应部分。',
  code,
  render: () => {
    const legend = create('div', (element) => {
      element.className = 'alert-demo-legend'
      for (const part of parts) {
        const swatch = create('span', (dot) => {
          dot.className = `alert-demo-swatch alert-demo-swatch-${part}`
        })
        element.append(create('span', (label) => {
          label.className = 'alert-demo-legend-item'
          label.append(swatch, part)
        }))
      }
    })
    const alert = create('antdwc-alert', (element) => {
      element.type = 'info'
      element.showIcon = true
      element.closable = true
      element.description = 'Info Description Info Description Info Description Info Description'
      element.styles = {
        root: { background: 'rgba(22, 119, 255, 0.08)' },
        icon: { background: 'rgba(250, 173, 20, 0.28)' },
        section: { background: 'rgba(82, 196, 26, 0.22)' },
        title: { background: 'rgba(114, 46, 209, 0.24)' },
        description: { background: 'rgba(19, 194, 194, 0.26)' },
        actions: { background: 'rgba(235, 47, 150, 0.2)' },
        close: { background: 'rgba(255, 77, 79, 0.26)' },
      }
      element.append(
        slot('title', 'Info Text'),
        slot('action', create('antdwc-flex', (flex) => {
          flex.vertical = true
          flex.gap = 'small'
          flex.className = 'alert-demo-actions'
          flex.append(
            create('antdwc-button', (button) => {
              button.size = 'small'
              button.type = 'primary'
              button.block = true
              button.append('Accept')
            }),
            create('antdwc-button', (button) => {
              button.size = 'small'
              button.danger = true
              button.ghost = true
              button.block = true
              button.append('Decline')
            }),
          )
        })),
      )
    })
    return create('div', (element) => {
      element.className = 'alert-demo-semantic'
      element.append(legend, alert)
    })
  },
}
