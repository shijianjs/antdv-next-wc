import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, paragraphs, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const topPanel = create('antdwc-modal', element => {
  element.open = false
  element.styles = { container: { marginTop: '-80px' } }
  element.append(slot('title', '20px to Top'))
  for (let i = 0; i < 3; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'some contents...' }))
  }
})

const centerPanel = create('antdwc-modal', element => {
  element.open = false
  element.centered = true
  element.append(slot('title', 'Vertically centered modal dialog'))
  for (let i = 0; i < 3; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'some contents...' }))
  }
})

const topTrigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Display a modal dialog at 20px to Top'
  button.addEventListener('click', () => {
    topPanel.open = true
    state.textContent = 'position=20px-top'
  })
})

const centerTrigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Vertically centered modal dialog'
  button.addEventListener('click', () => {
    centerPanel.open = true
    state.textContent = 'position=centered'
  })
})

for (const panel of [topPanel, centerPanel]) {
  panel.addEventListener('antdwc-cancel', () => { panel.open = false })
  panel.addEventListener('antdwc-ok', () => { panel.open = false })
}

const actions = create('div', node => {
  node.className = 'modal-demo-actions'
  node.append(topTrigger, centerTrigger)
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(actions, topPanel, centerPanel, state)
})`

/** One modal pinned near the top, one vertically centered. */
export const positionModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'position',
  title: '自定义位置',
  description: '第一个 Modal 用 styles.container 的负 marginTop 抵消默认 100px 顶部间距，得到距顶 20px；第二个开启 centered 垂直居中。',
  code,
  render: () => {
    const state = stateLine('position=none')
    const topPanel = modal('20px to Top', (element) => {
      element.styles = {container: {marginTop: '-80px'}}
      element.append(...paragraphs())
    })
    const centerPanel = modal('Vertically centered modal dialog', (element) => {
      element.centered = true
      element.append(...paragraphs())
    })
    const topTrigger = actionButton('Display a modal dialog at 20px to Top', () => {
      topPanel.open = true
      state.textContent = 'position=20px-top'
    }, 'primary')
    const centerTrigger = actionButton('Vertically centered modal dialog', () => {
      centerPanel.open = true
      state.textContent = 'position=centered'
    }, 'primary')
    for (const panel of [topPanel, centerPanel]) {
      panel.addEventListener('antdwc-ok', () => {
        panel.open = false
      })
    }
    const actions = create('div', (element) => {
      element.className = 'modal-demo-actions'
      element.append(topTrigger, centerTrigger)
    })
    return demoShell(actions, topPanel, centerPanel, state)
  },
}
