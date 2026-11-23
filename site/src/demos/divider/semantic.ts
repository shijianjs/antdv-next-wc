import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './divider-demo.css'

const code = `const parts = ['root', 'rail', 'content']
const legend = () => create('antdwc-flex', row => {
  row.wrap = true
  row.gap = 'small'
  for (const part of parts) {
    row.append(create('span', chip => {
      chip.className = 'divider-demo-legend-chip'
      chip.append(create('span', dot => {
        dot.className = 'divider-demo-swatch divider-demo-swatch-' + part
      }), part)
    }))
  }
})

const divider = create('antdwc-divider', element => {
  element.titlePlacement = 'left'
  element.variant = 'dotted'
  element.append('Dotted')
  element.styles = {
    root: { outline: '1px solid #1677ff', outlineOffset: '2px' },
    rail: { borderWidth: '2px' },
    content: { color: '#fa8c16', fontStyle: 'italic' },
  }
})

return create('div', element => {
  element.className = 'divider-demo'
  element.append(
    legend(),
    create('p', paragraph => {
      paragraph.append('Lorem ipsum dolor sit amet, consectetur adipiscing elit.')
    }),
    divider,
    create('p', paragraph => {
      paragraph.append('These are vertical dividers:')
    }),
    create('div', row => {
      row.className = 'divider-demo-inline'
      row.append(
        'These ',
        create('antdwc-divider', item => {
          item.orientation = 'vertical'
          item.styles = { root: { outline: '1px solid #1677ff' } }
        }),
        ' are ',
        create('antdwc-divider', item => {
          item.orientation = 'vertical'
          item.styles = { rail: { borderWidth: '2px' } }
        }),
        ' vertical dividers.',
      )
    }),
  )
})`

/** Divider has three semantic nodes: root, rail, content. */
export const semanticDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: '_semantic',
  title: '语义化结构',
  description: 'root / rail / content 三个语义节点用 styles 高亮，水平与垂直分割线共用同一组语义。',
  code,
  render: () => {
    const parts = ['root', 'rail', 'content'] as const
    const legend = () =>
      create('antdwc-flex', (row) => {
        row.wrap = true
        row.gap = 'small'
        for (const part of parts) {
          row.append(
            create('span', (chip) => {
              chip.className = 'divider-demo-legend-chip'
              chip.append(
                create('span', (dot) => {
                  dot.className = `divider-demo-swatch divider-demo-swatch-${part}`
                }),
                part,
              )
            }),
          )
        }
      })
    const divider = create('antdwc-divider', (element) => {
      element.titlePlacement = 'left'
      element.variant = 'dotted'
      element.append('Dotted')
      element.styles = {
        root: { outline: '1px solid #1677ff', outlineOffset: '2px' },
        rail: { borderWidth: '2px' },
        content: { color: '#fa8c16', fontStyle: 'italic' },
      }
    })
    return create('div', (element) => {
      element.className = 'divider-demo'
      element.append(
        legend(),
        create('p', (paragraph) => {
          paragraph.append('Lorem ipsum dolor sit amet, consectetur adipiscing elit.')
        }),
        divider,
        create('p', (paragraph) => {
          paragraph.append('These are vertical dividers:')
        }),
        create('div', (row) => {
          row.className = 'divider-demo-inline'
          row.append(
            'These ',
            create('antdwc-divider', (item) => {
              item.orientation = 'vertical'
              item.styles = { root: { outline: '1px solid #1677ff' } }
            }),
            ' are ',
            create('antdwc-divider', (item) => {
              item.orientation = 'vertical'
              item.styles = { rail: { borderWidth: '2px' } }
            }),
            ' vertical dividers.',
          )
        }),
      )
    })
  },
}
