import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './timeline-demo.css'

const parts = [
  'root',
  'item',
  'itemWrapper',
  'itemIcon',
  'itemSection',
  'itemHeader',
  'itemTitle',
  'itemContent',
  'itemRail',
] as const

const colors: Record<(typeof parts)[number], string> = {
  root: 'rgba(22, 119, 255, 0.06)',
  item: 'rgba(82, 196, 26, 0.1)',
  itemWrapper: 'rgba(250, 173, 20, 0.12)',
  itemIcon: 'rgba(114, 46, 209, 0.45)',
  itemSection: 'rgba(19, 194, 194, 0.18)',
  itemHeader: 'rgba(114, 46, 209, 0.25)',
  itemTitle: 'rgba(235, 47, 150, 0.26)',
  itemContent: 'rgba(82, 196, 26, 0.28)',
  itemRail: 'rgba(250, 173, 20, 0.35)',
}

const items = [
  { title: '2015-09-01', content: 'Create a services' },
  { title: '2015-09-01 09:12:11', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
  { title: '2015-09-01 09:12:11', content: 'Network problems being solved' },
]

const code = `const parts = [
  'root', 'item', 'itemWrapper', 'itemIcon', 'itemSection',
  'itemHeader', 'itemTitle', 'itemContent', 'itemRail',
]

const legend = create('div', element => {
  element.className = 'timeline-demo-legend'
  for (const part of parts) {
    element.append(create('span', label => {
      label.className = 'timeline-demo-legend-item'
      label.append(create('span', dot => {
        dot.className = 'timeline-demo-swatch timeline-demo-swatch-' + part
      }), part)
    }))
  }
})

const timeline = create('antdwc-timeline', element => {
  element.items = [
    { title: '2015-09-01', content: 'Create a services' },
    { title: '2015-09-01 09:12:11', content: 'Solve initial network problems' },
    { content: 'Technical testing' },
    { title: '2015-09-01 09:12:11', content: 'Network problems being solved' },
  ]
  element.styles = {
    root: { background: 'rgba(22, 119, 255, 0.06)' },
    item: { background: 'rgba(82, 196, 26, 0.1)' },
    itemWrapper: { background: 'rgba(250, 173, 20, 0.12)' },
    itemIcon: { background: 'rgba(114, 46, 209, 0.45)' },
    itemSection: { background: 'rgba(19, 194, 194, 0.18)' },
    itemHeader: { background: 'rgba(114, 46, 209, 0.25)' },
    itemTitle: { background: 'rgba(235, 47, 150, 0.26)' },
    itemContent: { background: 'rgba(82, 196, 26, 0.28)' },
    itemRail: { background: 'rgba(250, 173, 20, 0.35)' },
  }
})

return create('div', element => {
  element.className = 'timeline-demo-semantic'
  element.append(legend, timeline)
})`

/** Nine semantic parts, coloured through Timeline's `styles` map. */
export const semanticPartsTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: '_semantic',
  title: '语义化结构',
  description: 'legend 标出 root / item / wrapper / icon / section / header / title / content / rail。',
  code,
  render: () => {
    const legend = create('div', (element) => {
      element.className = 'timeline-demo-legend'
      for (const part of parts) {
        const swatch = create('span', (dot) => {
          dot.className = `timeline-demo-swatch timeline-demo-swatch-${part}`
        })
        element.append(create('span', (label) => {
          label.className = 'timeline-demo-legend-item'
          label.append(swatch, part)
        }))
      }
    })
    const timeline = create('antdwc-timeline', (element) => {
      element.items = items
      element.styles = {
        root: { background: colors.root },
        item: { background: colors.item },
        itemWrapper: { background: colors.itemWrapper },
        itemIcon: { background: colors.itemIcon },
        itemSection: { background: colors.itemSection },
        itemHeader: { background: colors.itemHeader },
        itemTitle: { background: colors.itemTitle },
        itemContent: { background: colors.itemContent },
        itemRail: { background: colors.itemRail },
      }
    })
    return create('div', (element) => {
      element.className = 'timeline-demo-semantic'
      element.append(legend, timeline)
    })
  },
}
