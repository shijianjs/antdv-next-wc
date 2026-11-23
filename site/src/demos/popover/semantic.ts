import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './popover-demo.css'

const code = `const trigger = create('antdwc-button', button => button.append('Open'))
const element = create('antdwc-popover', node => {
  node.open = true
  node.placement = 'top'
  node.styles = {
    root: { padding: '4px' },
    container: { background: '#e6f4ff', border: '1px solid #91caff' },
    title: { color: '#1677ff' },
    content: { background: '#fffbe6' },
    arrow: { background: '#e6f4ff' },
  }
})
element.append(slot('title', 'Hello'), slot('content', 'Ant Design love you!'), trigger)
return element`

const partNames = ['root', 'container', 'title', 'content', 'arrow'] as const

function legend(): HTMLElement {
  const list = create('ul', (element) => {
    element.className = 'popover-demo-legend'
  })
  for (const name of partNames) {
    const item = create('li')
    item.append(
      create('span', (swatch) => {
        swatch.className = `popover-legend-${name}`
      }),
      name,
    )
    list.append(item)
  }
  return list
}

export const semanticPopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / container / title / content / arrow 五部分用 styles 上色。',
  code,
  render: () => {
    const trigger = create('antdwc-button', (button) => button.append('Open'))
    const element = create('antdwc-popover', (node) => {
      node.open = true
      node.placement = 'top'
      node.styles = {
        root: { padding: '4px' },
        container: { background: '#e6f4ff', border: '1px solid #91caff' },
        title: { color: '#1677ff' },
        content: { background: '#fffbe6' },
        arrow: { background: '#e6f4ff' },
      }
    })
    element.append(slot('title', 'Hello'), slot('content', 'Ant Design love you!'), trigger)
    const wrapper = create('div', (node) => {
      node.className = 'popover-demo-semantic'
    })
    wrapper.append(element, legend())
    return wrapper
  },
}
