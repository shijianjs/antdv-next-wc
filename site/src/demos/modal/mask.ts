import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const panel = create('antdwc-modal', element => {
  element.open = false
  element.append(slot('title', 'Title'), create('p', paragraph => {
    paragraph.textContent = 'Some contents...'
  }))
})

const configs = [
  { label: 'blur', mask: { blur: true } },
  { label: 'Dimmed mask', mask: { blur: false } },
  { label: 'No mask', mask: false },
]

const buttons = configs.map(config => create('antdwc-button', button => {
  button.textContent = config.label
  button.addEventListener('click', () => {
    panel.mask = config.mask
    panel.open = true
    state.textContent = 'mask=' + config.label
  })
}))

const actions = create('div', node => {
  node.className = 'modal-demo-actions'
  node.append(...buttons)
})

panel.addEventListener('antdwc-cancel', () => {
  panel.open = false
  state.textContent = state.textContent + ' open=false'
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(actions, panel, state)
})`

/** One modal switching between blurred, dimmed and mask-less modes. */
export const maskModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'mask',
  title: '遮罩',
  description: '同一个 Modal 依次切换 mask={blur:true}、{blur:false} 与 false，分别得到模糊、变暗和无遮罩三种效果。',
  code,
  render: () => {
    const state = stateLine('mask=blur')
    const panel = modal('Title', (element) => {
      element.append(create('p', (paragraph) => {
        paragraph.textContent = 'Some contents...'
      }))
    })
    const configs: Array<{label: string; mask: boolean | {blur: boolean}}> = [
      {label: 'blur', mask: {blur: true}},
      {label: 'Dimmed mask', mask: {blur: false}},
      {label: 'No mask', mask: false},
    ]
    const buttons = configs.map(config => actionButton(config.label, () => {
      panel.mask = config.mask
      panel.open = true
      state.textContent = `mask=${config.label}`
    }))
    const actions = create('div', (element) => {
      element.className = 'modal-demo-actions'
      element.append(...buttons)
    })
    return demoShell(actions, panel, state)
  },
}
