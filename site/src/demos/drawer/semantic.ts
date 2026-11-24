import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { demoShell, drawer, stateLine } from './shared'
import './drawer-demo.css'

const code = `const footerLink = create('span', node => { node.textContent = 'Footer' })
const cancelButton = create('antdwc-button', button => {
  button.textContent = 'Cancel'
  button.addEventListener('click', () => { panel.open = false })
})

const panel = create('antdwc-drawer', element => {
  element.title = 'Title'
  element.placement = 'right'
  element.open = true
  element.getContainer = false
  element.size = 300
  element.resizable = true
  element.rootStyle = { position: 'absolute' }
  element.styles = {
    root: { background: '#e6f4ff' },
    header: { background: '#fffbe6' },
    title: { color: '#0958d9' },
    body: { background: '#f6ffed' },
    footer: { background: '#fff0f6' },
    extra: { background: '#fff7e6' },
  }
  element.append(slot('footer', footerLink), slot('extra', cancelButton))
})

return create('div', frame => {
  frame.className = 'drawer-demo-frame'
  frame.append(panel)
})`

/** Inline, always-open drawer with semantic slot colours and a legend. */
export const semanticDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: '_semantic',
  title: '语义化结构',
  description: 'open=true + getContainer=false 固定局部面板，styles.root / header / title / body / footer / extra 着色，图例对应六个语义槽位。',
  code,
  render: () => {
    const state = stateLine('semantic drawer')
    const panel = drawer('Title', (element) => {
      element.placement = 'right'
      element.open = true
      element.getContainer = false
      element.size = 300
      element.resizable = true
      element.rootStyle = {position: 'absolute'}
      element.mask = false
      element.styles = {
        root: {background: '#e6f4ff'},
        header: {background: '#fffbe6'},
        title: {color: '#0958d9'},
        body: {background: '#f6ffed'},
        footer: {background: '#fff0f6'},
        extra: {background: '#fff7e6'},
      }
      element.append(create('p', (node) => {
        node.textContent = 'Some contents...'
      }))
      element.append(slot('footer', create('antdwc-typography-link', (link) => {
        link.textContent = 'Footer'
      })))
      element.append(slot('extra', create('antdwc-button', (button) => {
        button.textContent = 'Cancel'
      })))
    })
    state.textContent = `open=${String(panel.open)} slots=root,header,title,body,footer,extra`
    const legend = create('div', (element) => {
      element.className = 'drawer-demo-legend'
      const parts: Array<[string, string]> = [
        ['root', '#e6f4ff'],
        ['header', '#fffbe6'],
        ['title', '#0958d9'],
        ['body', '#f6ffed'],
        ['footer', '#fff0f6'],
        ['extra', '#fff7e6'],
      ]
      for (const [name, color] of parts) {
        element.append(create('span', (label) => {
          label.textContent = name
          const swatch = create('i', (dot) => {
            dot.className = 'drawer-demo-swatch'
            dot.style.background = color
          })
          label.prepend(swatch)
        }))
      }
    })
    const frame = create('div', (element) => {
      element.className = 'drawer-demo-frame drawer-demo-semantic-frame'
      element.append(panel)
    })
    return demoShell(frame, legend, state)
  },
}
