import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './button-demo.css'

const code = `const parts = ['root', 'icon', 'content']
const legend = () => create('antdwc-flex', row => {
  row.wrap = true
  row.gap = 'small'
  for (const part of parts) {
    row.append(create('span', chip => {
      chip.className = 'button-demo-legend-chip'
      chip.append(create('span', dot => {
        dot.className = 'button-demo-swatch button-demo-swatch-' + part
      }), part)
    }))
  }
})

const button = create('antdwc-button', element => {
  element.type = 'primary'
  element.append(
    slot('icon', create('span', glyph => {
      glyph.className = 'button-demo-icon button-demo-icon-star'
    })),
    'Antdv Next',
  )
  element.styles = {
    root: { outline: '2px solid #1677ff', outlineOffset: '2px' },
    icon: { background: 'rgba(82, 196, 26, 0.35)' },
    content: { background: 'rgba(250, 140, 22, 0.35)' },
  }
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(legend(), button)
})`

/** Button semantics: root, icon, content. */
export const semanticButtonDemo: DemoDefinition = {
  component: 'button',
  slug: '_semantic',
  title: '语义化结构',
  description: 'root / icon / content 三个语义节点用 styles 高亮。',
  code,
  render: () => {
    const parts = ['root', 'icon', 'content'] as const
    const legend = () =>
      create('antdwc-flex', (row) => {
        row.wrap = true
        row.gap = 'small'
        for (const part of parts) {
          row.append(
            create('span', (chip) => {
              chip.className = 'button-demo-legend-chip'
              chip.append(
                create('span', (dot) => {
                  dot.className = `button-demo-swatch button-demo-swatch-${part}`
                }),
                part,
              )
            }),
          )
        }
      })
    const button = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append(
        slot(
          'icon',
          create('span', (glyph) => {
            glyph.className = 'button-demo-icon button-demo-icon-star'
          }),
        ),
        'Antdv Next',
      )
      element.styles = {
        root: { outline: '2px solid #1677ff', outlineOffset: '2px' },
        icon: { background: 'rgba(82, 196, 26, 0.35)' },
        content: { background: 'rgba(250, 140, 22, 0.35)' },
      }
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(legend(), button)
    })
  },
}
