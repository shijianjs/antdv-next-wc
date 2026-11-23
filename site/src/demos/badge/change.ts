import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge, row, stack} from './shared'
import './badge-demo.css'

const code = `const avatar = () => create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})

const target = create('antdwc-badge', element => {
  element.count = 5
  element.append(avatar())
})
const dotTarget = create('antdwc-badge', element => {
  element.dot = true
  element.append(avatar())
})

const button = (label, onClick) => create('antdwc-button', element => {
  element.append(label)
  element.addEventListener('click', onClick)
})

const controls = create('div', element => {
  element.className = 'badge-controls'
})
controls.append(
  button('−', () => {
    target.count = Math.max(0, target.count - 1)
  }),
  button('+', () => {
    target.count = target.count + 1
  }),
  button('?', () => {
    target.count = Math.floor(Math.random() * 100)
  }),
)

const switchElement = create('antdwc-switch', element => {
  element.checked = true
  element.addEventListener('antdwc-update-checked', event => {
    dotTarget.dot = event.detail?.checked ?? event.detail
  })
})

const wrap = create('div', element => {
  element.className = 'badge-stack'
})
wrap.append(
  create('div', element => {
    element.className = 'badge-row'
    element.append(target, controls)
  }),
  create('div', element => {
    element.className = 'badge-row'
    element.append(dotTarget, switchElement)
  }),
)
return wrap`

function render(): HTMLElement {
  const target = badge(avatar(), {count: 5})
  const dotTarget = badge(avatar(), {dot: true})

  const button = (label: string, onClick: () => void): HTMLElement => {
    const element = document.createElement('antdwc-button')
    element.append(label)
    element.addEventListener('click', onClick)
    return element
  }

  const controls = document.createElement('div')
  controls.className = 'badge-controls'
  controls.append(
    button('−', () => {
      target.count = Math.max(0, Number(target.count ?? 0) - 1)
    }),
    button('+', () => {
      target.count = Number(target.count ?? 0) + 1
    }),
    button('?', () => {
      target.count = Math.floor(Math.random() * 100)
    }),
  )

  const switchElement = document.createElement('antdwc-switch') as HTMLElement & {checked: boolean}
  switchElement.checked = true
  switchElement.addEventListener('antdwc-update-checked', event => {
    const detail = (event as CustomEvent<{checked?: boolean} | boolean>).detail
    dotTarget.dot = typeof detail === 'boolean' ? detail : Boolean(detail?.checked)
  })

  return stack([
    row([target, controls]),
    row([dotTarget, switchElement]),
  ])
}

export const changeBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'change',
  title: '动态变化',
  description: '`− / + / ?` 三个按钮改同一个 Badge 的 `count`，切换 Switch 控制第二个 Badge 的 `dot`；动画由组件内部处理。',
  code,
  render,
}
