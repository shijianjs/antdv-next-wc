import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, paragraphs, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const widePanel = create('antdwc-modal', element => {
  element.open = false
  element.centered = true
  element.width = 1000
  element.append(slot('title', 'Modal 1000px width'))
  for (let i = 0; i < 3; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'some contents...' }))
  }
})

const responsivePanel = create('antdwc-modal', element => {
  element.open = false
  element.centered = true
  element.width = { xs: '90%', sm: '80%', md: '70%', lg: '60%', xl: '50%', xxl: '40%' }
  element.append(slot('title', 'Modal responsive width'))
  for (let i = 0; i < 3; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'some contents...' }))
  }
})

const wideTrigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal of 1000px width'
  button.addEventListener('click', () => {
    widePanel.open = true
    state.textContent = 'width=1000'
  })
})

const responsiveTrigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal of responsive width'
  button.addEventListener('click', () => {
    responsivePanel.open = true
    state.textContent = 'width=responsive'
  })
})

for (const panel of [widePanel, responsivePanel]) {
  panel.addEventListener('antdwc-cancel', () => { panel.open = false })
  panel.addEventListener('antdwc-ok', () => { panel.open = false })
}

const actions = create('div', node => {
  node.className = 'modal-demo-actions'
  node.append(wideTrigger, responsiveTrigger)
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(actions, widePanel, responsivePanel, state)
})`

/** Fixed 1000px width and a breakpoint-responsive width object. */
export const widthModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'width',
  title: '自定义模态的宽度',
  description: '第一个 Modal 固定 1000px，第二个把 width 设为 xs→xxl 的百分比对象，由组件按视口断点解析。',
  code,
  render: () => {
    const state = stateLine('width=none')
    const widePanel = modal('Modal 1000px width', (element) => {
      element.centered = true
      element.width = 1000
      element.append(...paragraphs())
    })
    const responsivePanel = modal('Modal responsive width', (element) => {
      element.centered = true
      element.width = {xs: '90%', sm: '80%', md: '70%', lg: '60%', xl: '50%', xxl: '40%'}
      element.append(...paragraphs())
    })
    const wideTrigger = actionButton('Open Modal of 1000px width', () => {
      widePanel.open = true
      state.textContent = 'width=1000'
    }, 'primary')
    const responsiveTrigger = actionButton('Open Modal of responsive width', () => {
      responsivePanel.open = true
      state.textContent = 'width=responsive'
    }, 'primary')
    for (const panel of [widePanel, responsivePanel]) {
      panel.addEventListener('antdwc-ok', () => {
        panel.open = false
      })
    }
    const actions = create('div', (element) => {
      element.className = 'modal-demo-actions'
      element.append(wideTrigger, responsiveTrigger)
    })
    return demoShell(actions, widePanel, responsivePanel, state)
  },
}
