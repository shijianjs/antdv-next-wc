import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {demoShell, modal, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const panel = create('antdwc-modal', element => {
  element.open = true
  element.getContainer = false
  element.width = 300
  element.classes = {
    root: 'modal-semantic-root',
    mask: 'modal-semantic-mask',
    container: 'modal-semantic-container',
    wrapper: 'modal-semantic-wrapper',
    header: 'modal-semantic-header',
    title: 'modal-semantic-title',
    body: 'modal-semantic-body',
    footer: 'modal-semantic-footer',
    close: 'modal-semantic-close',
  }
  element.styles = {
    root: { position: 'absolute', inset: 0, background: '#fafafa' },
    mask: { position: 'absolute', inset: 0, zIndex: 1, background: 'rgba(22, 119, 255, 0.08)' },
    wrapper: { position: 'absolute', inset: 0, zIndex: 1 },
    container: { border: '2px solid rgb(22, 119, 255)', boxShadow: '0 8px 24px rgba(22,119,255,0.18)' },
    header: { background: '#fffbe6' },
    title: { color: '#0958d9' },
    body: { background: '#f6ffed' },
    footer: { background: '#fff0f6' },
    close: { color: '#cf1322' },
  }
  element.append(slot('title', 'Title'))
  element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
})

return create('div', frame => {
  frame.className = 'modal-demo-frame modal-demo-semantic-frame'
  frame.append(panel)
})`

/** All nine modal semantic slots coloured inside an inline frame. */
export const semanticModalDemo: DemoDefinition = {
  component: 'modal',
  slug: '_semantic',
  title: '语义化结构',
  description: 'getContainer=false 把 Modal 固定在局部框内，为 root / mask / container / wrapper / header / title / body / footer / close 全部挂类并着色。',
  code,
  render: () => {
    const state = stateLine('semantic slots=9')
    const panel = modal('Title', (element) => {
      element.open = true
      element.getContainer = false
      element.width = 300
      element.classes = {
        root: 'modal-semantic-root',
        mask: 'modal-semantic-mask',
        container: 'modal-semantic-container',
        wrapper: 'modal-semantic-wrapper',
        header: 'modal-semantic-header',
        title: 'modal-semantic-title',
        body: 'modal-semantic-body',
        footer: 'modal-semantic-footer',
        close: 'modal-semantic-close',
      }
      element.styles = {
        root: {position: 'absolute', inset: 0, background: '#fafafa'},
        mask: {position: 'absolute', inset: 0, zIndex: 1, background: 'rgba(22, 119, 255, 0.08)'},
        wrapper: {position: 'absolute', inset: 0, zIndex: 1},
        container: {border: '2px solid rgb(22, 119, 255)', boxShadow: '0 8px 24px rgba(22,119,255,0.18)'},
        header: {background: '#fffbe6'},
        title: {color: '#0958d9'},
        body: {background: '#f6ffed'},
        footer: {background: '#fff0f6'},
        close: {color: '#cf1322'},
      }
      element.append(create('p', (paragraph) => {
        paragraph.textContent = 'Some contents...'
      }))
    })
    const legend = create('div', (element) => {
      element.className = 'modal-demo-legend'
      const parts: Array<[string, string]> = [
        ['root', '#fafafa'],
        ['mask', 'rgba(22,119,255,0.08)'],
        ['container', '#1677ff'],
        ['header', '#fffbe6'],
        ['title', '#0958d9'],
        ['body', '#f6ffed'],
        ['footer', '#fff0f6'],
        ['close', '#cf1322'],
      ]
      for (const [name, color] of parts) {
        element.append(create('span', (label) => {
          label.textContent = name
          const swatch = create('i', (dot) => {
            dot.className = 'modal-demo-swatch'
            dot.style.background = color
          })
          label.prepend(swatch)
        }))
      }
    })
    const frame = create('div', (element) => {
      element.className = 'modal-demo-frame modal-demo-semantic-frame'
      element.append(panel)
    })
    return demoShell(frame, legend, state)
  },
}
