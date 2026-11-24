import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const mentions = create('antdwc-mentions', element => {
  element.value = '@'
  element.style.width = '100%'
  element.placeholder = 'Type @ to open the popup'
  element.options = [
    { value: 'afc163', label: 'afc163' },
    { value: 'zombieJ', label: 'zombieJ' },
  ]
  element.styles = {
    root: { borderColor: '#1677ff' },
    textarea: { background: '#f0f7ff' },
    suffix: { color: '#1677ff' },
    popup: { border: '1px solid #91caff' },
  }
})

const legend = create('div', element => {
  element.className = 'mentions-demo-legend'
  const parts = [
    ['root', '#1677ff'],
    ['textarea', '#f0f7ff'],
    ['suffix', '#1677ff'],
    ['popup', '#91caff'],
  ]
  for (const [name, color] of parts) {
    const item = create('span', label => {
      label.textContent = name
      const swatch = create('i', dot => {
        dot.className = 'mentions-demo-swatch'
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
  element.append(mentions, legend)
})`

/** Semantic style hooks visualised with a legend. */
export const semanticMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: '_semantic',
  title: '语义化结构',
  description:
    'styles.root / textarea / suffix / popup 四个语义槽位的着色示例；popup 需输入 @ 打开浮层后可见。',
  code,
  render: () => {
    const mentions = create('antdwc-mentions', (element) => {
      element.value = '@'
      element.style.width = '100%'
      element.placeholder = 'Type @ to open the popup'
      element.options = [
        {value: 'afc163', label: 'afc163'},
        {value: 'zombieJ', label: 'zombieJ'},
      ]
      element.styles = {
        root: {borderColor: '#1677ff'},
        textarea: {background: '#f0f7ff'},
        suffix: {color: '#1677ff'},
        popup: {border: '1px solid #91caff'},
      }
    })
    const legend = create('div', (element) => {
      element.className = 'mentions-demo-legend'
      const parts: [string, string][] = [
        ['root', '#1677ff'],
        ['textarea', '#f0f7ff'],
        ['suffix', '#1677ff'],
        ['popup', '#91caff'],
      ]
      for (const [name, color] of parts) {
        const item = create('span', (label) => {
          label.textContent = name
          const swatch = create('i', (dot) => {
            dot.className = 'mentions-demo-swatch'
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
      element.append(mentions, legend)
    })
  },
}
