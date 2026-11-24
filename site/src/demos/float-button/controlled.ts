import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const bar = create('div', element => { element.className = 'float-button-controlled-bar' })
const openLabel = create('span', element => { element.append('open: true') })
const switcher = create('antdwc-switch', element => { element.checked = true })
bar.append(openLabel, switcher)
const stage = create('div', element => { element.className = 'float-button-group-stage' })
const groups = [24, 94].map((end, index) => {
  const group = create('antdwc-float-button-group', element => {
    element.open = true
    element.trigger = 'click'
    element.shape = index === 0 ? 'circle' : 'square'
    element.styles = {root: {position: 'absolute', insetInlineEnd: end + 'px', insetBlockEnd: '24px'}}
    element.append(slot('icon', '☎'), create('antdwc-float-button'), create('antdwc-float-button'), create('antdwc-float-button', button => { button.icon = '💬' }))
  })
  group.addEventListener('antdwc-update-open', event => { group.open = Boolean(event.detail) })
  return group
})
switcher.addEventListener('antdwc-update-checked', event => {
  const checked = Boolean(event.detail)
  switcher.checked = checked
  openLabel.replaceChildren('open: ' + checked)
  groups.forEach(group => { group.open = checked })
})
stage.append(...groups)
const wrapper = create('div', element => { element.append(bar, stage) })
return wrapper`

export const controlledFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'controlled',
  title: '受控展开',
  description: 'Switch 统一控制两个组的 open；组自己 emit 的 update-open 也回写 open。',
  code,
  render: () => {
    const bar = create('div', (element) => { element.className = 'float-button-controlled-bar' })
    const label = create('span', (element) => { element.append('open: true') })
    const switcher = create('antdwc-switch', (element) => { element.checked = true })
    bar.append(label, switcher)
    const wrapper = stage([])
    const groups = [24, 94].map((end, index) =>
      create('antdwc-float-button-group', (element) => {
        element.open = true
        element.trigger = 'click'
        element.shape = index === 0 ? 'circle' : 'square'
        element.styles = {root: at(end, 24)}
        element.append(
          slot('icon', '☎'),
          create('antdwc-float-button'),
          create('antdwc-float-button'),
          create('antdwc-float-button', (button) => { button.icon = '💬' }),
        )
      }),
    )
    groups.forEach((group) => {
      group.addEventListener('antdwc-update-open', (event) => { group.open = Boolean((event as CustomEvent).detail) })
    })
    switcher.addEventListener('antdwc-update-checked', (event) => {
      const checked = Boolean((event as CustomEvent).detail)
      switcher.checked = checked
      label.replaceChildren(`open: ${checked}`)
      groups.forEach((group) => { group.open = checked })
    })
    wrapper.className = 'float-button-group-stage'
    wrapper.append(...groups)
    const shell = create('div', (element) => { element.append(bar, wrapper) })
    return shell
  },
}
