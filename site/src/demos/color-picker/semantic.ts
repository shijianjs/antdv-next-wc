import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, row, stateLine } from './shared'
import './color-picker-demo.css'

const code = `const openPicker = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
  element.open = true
  element.showText = true
  element.styles = {
    root: { borderRadius: '8px' },
    body: { background: '#f6ffed' },
    content: { color: '#0958d9' },
    description: { color: '#389e0d' },
    popup: {
      root: { border: '2px solid #1677ff', borderRadius: '8px' },
      container: { background: '#e6f4ff' },
    },
  }
})

const closedPicker = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
  element.open = false
  element.allowClear = true
})

return create('antdwc-flex', column => {
  column.vertical = true
  column.gap = 'middle'
  column.append(openPicker, closedPicker)
})`

/** Always-open picker with semantic popup styles and a legend. */
export const semanticColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: '_semantic',
  title: '语义化结构',
  description: 'open=true 固定弹层，styles.root / body / content / description / popup.root / popup.container 着色；图例对应六个槽位。',
  code,
  render: () => {
    const state = stateLine('open=true')
    const openPicker = colorPicker((element) => {
      element.value = '#1677ff'
      element.open = true
      element.showText = true
      element.styles = {
        root: {borderRadius: '8px'},
        body: {background: '#f6ffed'},
        content: {color: '#0958d9'},
        description: {color: '#389e0d'},
        popup: {
          root: {border: '2px solid #1677ff', borderRadius: '8px'},
          container: {background: '#e6f4ff'},
        },
      }
    })
    const closedPicker = colorPicker((element) => {
      element.open = false
      element.allowClear = true
    })
    const legend = create('div', (element) => {
      element.className = 'color-picker-demo-legend'
      const parts: Array<[string, string]> = [
        ['root', '#fff'],
        ['body', '#f6ffed'],
        ['content', '#0958d9'],
        ['description', '#389e0d'],
        ['popup.root', '#1677ff'],
        ['popup.container', '#e6f4ff'],
      ]
      for (const [name, color] of parts) {
        element.append(create('span', (label) => {
          label.textContent = name
          const swatch = create('i', (dot) => {
            dot.className = 'color-picker-demo-swatch'
            dot.style.background = color
          })
          label.prepend(swatch)
        }))
      }
    })
    const frame = create('div', (element) => {
      element.className = 'color-picker-demo-semantic-frame'
      element.append(openPicker, closedPicker)
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(frame, legend, state)
    })
  },
}
