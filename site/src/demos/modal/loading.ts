import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, paragraphs, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })
let timer = 0

function startLoading() {
  panel.open = true
  panel.loading = true
  state.textContent = 'loading=true'
  clearTimeout(timer)
  timer = setTimeout(() => {
    panel.loading = false
    state.textContent = 'loading=false'
  }, 2000)
}

const reload = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Reload'
  button.addEventListener('click', startLoading)
})

const panel = create('antdwc-modal', element => {
  element.open = false
  element.loading = true
  element.append(slot('title', 'Loading Modal'))
  element.append(slot('footer', reload))
  for (let i = 0; i < 3; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
  }
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal'
  button.addEventListener('click', startLoading)
})

panel.addEventListener('antdwc-cancel', () => {
  clearTimeout(timer)
  panel.loading = false
  panel.open = false
  state.textContent = 'cancel'
})

state.textContent = 'loading=false'

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, panel, state)
})`

/** Skeleton body for two seconds; the footer can restart it. */
export const loadingModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'loading',
  title: '加载中',
  description: '打开后 loading 保持 2 秒，内容区显示骨架；footer 里的 Reload 再次进入加载态。',
  code,
  render: () => {
    const state = stateLine('loading=false')
    let timer = 0
    const panel = modal('Loading Modal', (element) => {
      element.loading = true
      element.append(...paragraphs())
    })
    const startLoading = () => {
      panel.open = true
      panel.loading = true
      state.textContent = 'loading=true'
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        panel.loading = false
        state.textContent = 'loading=false'
      }, 2000)
    }
    const reload = actionButton('Reload', startLoading, 'primary')
    panel.append(slot('footer', reload))
    const trigger = actionButton('Open Modal', startLoading, 'primary')
    panel.addEventListener('antdwc-cancel', () => {
      window.clearTimeout(timer)
      panel.loading = false
      panel.open = false
      state.textContent = 'cancel'
    })
    return demoShell(trigger, panel, state)
  },
}
