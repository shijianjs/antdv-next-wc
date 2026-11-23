import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {avatar} from './shared'
import './avatar-demo.css'

const maxStyle = {backgroundColor: '#52c41a', color: '#fff'}

const code = `const maxStyle = {backgroundColor: '#52c41a', color: '#fff'}
const limit = 3
let count = 4
let overflowInFinal = true

const group = create('antdwc-avatar-group')
group.max = {count: limit - 1, style: maxStyle}

const render = () => {
  const avatars = []
  for (let index = 1; index <= count; index += 1) {
    const element = create('antdwc-avatar', node => {
      node.styles = {root: {backgroundColor: '#f56a00', color: '#fff'}}
      node.append(String.fromCharCode(64 + index))
    })
    avatars.push(element)
  }
  const merged = overflowInFinal && limit < count ? limit - 1 : limit
  group.max = {count: merged, style: maxStyle}
  group.replaceChildren(...avatars)
}

const countInput = create('antdwc-input-number', node => {
  node.value = count
  node.min = 2
  node.max = 10
  node.mode = 'spinner'
})
countInput.addEventListener('antdwc-update-value', event => {
  count = Number(event.detail)
  render()
})

const toggle = create('antdwc-switch', node => {
  node.checked = overflowInFinal
})
toggle.addEventListener('antdwc-update-checked', event => {
  overflowInFinal = Boolean(event.detail)
  render()
})

const column = (...children) => {
  const element = create('div', node => {
    node.className = 'avatar-demo-max'
  })
  element.append(...children)
  return element
}

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'avatar-demo-max-row'
  })
  element.append(...children)
  return element
}

const label1 = create('span')
label1.append('Avatar count:')
const label2 = create('span')
label2.append('overflowInFinal:')

render()
const output = create('div')
output.append(
  row(label1, countInput),
  row(label2, toggle),
  group,
)
return output`

export const maxCountAvatarDemo: DemoDefinition = {
  component: 'avatar',
  slug: 'max-count',
  title: '最大数量',
  description:
    'max.count 固定 3；开启 overflowInFinal 且头像超过 3 个时把 max 降到 2，从而给 “+N” 预留一个位置。',
  code,
  render: () => {
    const limit = 3
    let count = 4
    let overflowInFinal = true

    const group = create('antdwc-avatar-group')
    group.max = {count: limit - 1, style: maxStyle}

    function render(): void {
      const avatars = Array.from({length: count}, (_, offset) =>
        avatar(String.fromCharCode(65 + offset), {color: 'orange'}),
      )
      const merged = overflowInFinal && limit < count ? limit - 1 : limit
      group.max = {count: merged, style: maxStyle}
      group.replaceChildren(...avatars)
    }

    const countInput = create('antdwc-input-number')
    countInput.value = count
    countInput.min = 2
    countInput.max = 10
    countInput.mode = 'spinner'
    countInput.addEventListener('antdwc-update-value', event => {
      count = Number((event as CustomEvent).detail)
      render()
    })

    const toggle = create('antdwc-switch')
    toggle.checked = overflowInFinal
    toggle.addEventListener('antdwc-update-checked', event => {
      overflowInFinal = Boolean((event as CustomEvent).detail)
      render()
    })

    const label1 = create('span')
    label1.append('Avatar count:')
    const label2 = create('span')
    label2.append('overflowInFinal:')

    render()
    const wrapper = create('div', node => {
      node.className = 'avatar-demo-max'
    })
    const row1 = create('div', node => {
      node.className = 'avatar-demo-max-row'
    })
    row1.append(label1, countInput)
    const row2 = create('div', node => {
      node.className = 'avatar-demo-max-row'
    })
    row2.append(label2, toggle)
    wrapper.append(row1, row2, group)
    return wrapper
  },
}
