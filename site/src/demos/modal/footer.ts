import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, paragraphs, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })
let timer = 0

const panel = create('antdwc-modal', element => {
  element.open = false
  element.append(slot('title', 'Title'))
  for (let i = 0; i < 5; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
  }
})

const back = create('antdwc-button', button => {
  button.textContent = 'Return'
  button.addEventListener('click', () => {
    panel.open = false
    state.textContent = 'return'
  })
})

const submit = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Submit'
  button.addEventListener('click', () => {
    button.loading = true
    state.textContent = 'submit loading=true'
    clearTimeout(timer)
    timer = setTimeout(() => {
      button.loading = false
      panel.open = false
      state.textContent = 'submitted'
    }, 3000)
  })
})

const google = create('antdwc-button', button => {
  button.type = 'primary'
  button.href = 'https://google.com'
  button.target = '_blank'
  button.textContent = 'Search on Google'
  button.addEventListener('click', () => {
    button.loading = true
    state.textContent = 'google loading=true'
    clearTimeout(timer)
    timer = setTimeout(() => {
      button.loading = false
      panel.open = false
      state.textContent = 'google submitted'
    }, 3000)
  })
})

const footer = create('div', node => {
  node.style.display = 'flex'
  node.style.gap = '8px'
  node.append(back, submit, google)
})
panel.append(slot('footer', footer))

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal with customized footer'
  button.addEventListener('click', () => {
    panel.open = true
    state.textContent = 'open=true'
  })
})

panel.addEventListener('antdwc-cancel', () => {
  clearTimeout(timer)
  panel.open = false
  state.textContent = 'cancel'
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, panel, state)
})`

/** Footer slot with Return / Submit / external-link buttons. */
export const footerModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'footer',
  title: '自定义页脚',
  description: 'footer 插槽替换默认按钮：Return 关闭，Submit 与 Google 链接按钮加载 3 秒后关闭；三个按钮共享同一个计时器。',
  code,
  render: () => {
    const state = stateLine()
    let timer = 0
    const panel = modal('Title', (element) => {
      element.append(...paragraphs([
        'Some contents...',
        'Some contents...',
        'Some contents...',
        'Some contents...',
        'Some contents...',
      ]))
    })
    const back = actionButton('Return', () => {
      panel.open = false
      state.textContent = 'return'
    })
    const submit = actionButton('Submit', () => {
      submit.loading = true
      state.textContent = 'submit loading=true'
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        submit.loading = false
        panel.open = false
        state.textContent = 'submitted'
      }, 3000)
    }, 'primary')
    const google = actionButton('Search on Google', () => {
      google.loading = true
      state.textContent = 'google loading=true'
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        google.loading = false
        panel.open = false
        state.textContent = 'google submitted'
      }, 3000)
    }, 'primary')
    google.href = 'https://google.com'
    google.target = '_blank'
    const footer = create('div', (element) => {
      element.style.display = 'flex'
      element.style.gap = '8px'
      element.append(back, submit, google)
    })
    panel.append(slot('footer', footer))
    const trigger = actionButton('Open Modal with customized footer', () => {
      panel.open = true
      state.textContent = 'open=true'
    }, 'primary')
    panel.addEventListener('antdwc-cancel', () => {
      window.clearTimeout(timer)
      panel.open = false
      state.textContent = 'cancel'
    })
    return demoShell(trigger, panel, state)
  },
}
