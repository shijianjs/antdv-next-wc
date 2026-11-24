import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const iconButton = (label, href) => create('antdwc-button', element => {
  if (href) element.href = href
  element.append(slot('icon', '🙂'), label)
})
const extraCard = create('antdwc-card', element => {
  element.title = '#57727 Card extra'
  element.append(slot('extra', iconButton('Test')))
  element.append('Button in Card extra should be vertically centered with the title.')
})
const actionCard = create('antdwc-card', element => {
  element.title = '#59725 Card actions'
  element.actions = ['🙂 Edit', '🙂 Edit', '📄 Details']
  element.append('Buttons with and without href should have the same icon spacing.')
})
const inline = create('div', element => { element.className = 'card-demo-inline' })
inline.append(iconButton('Cancel'), iconButton('Confirm'))
const regression = create('antdwc-card', element => {
  element.title = '#57896 regression minimum case'
  element.append(inline)
})
const stack = create('div', element => { element.className = 'card-demo-stack' })
stack.append(extraCard, actionCard, regression)
return stack`

export const buttonAlignmentDebugCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'button-alignment-debug',
  title: '按钮对齐调试',
  description: 'extra / actions 里按钮图标的垂直对齐回归；图标用 emoji 占位，内部 Popconfirm 面板不暴露。',
  code,
  render: () => {
    const iconButton = (label: string, href?: string): HTMLElement =>
      create('antdwc-button', (element) => {
        if (href) element.href = href
        element.append(slot('icon', '🙂'), label)
      })
    const extraCard = create('antdwc-card', (element) => {
      element.title = '#57727 Card extra'
      element.append(slot('extra', iconButton('Test')))
      element.append('Button in Card extra should be vertically centered with the title.')
    })
    const actionCard = create('antdwc-card', (element) => {
      element.title = '#59725 Card actions'
      element.actions = ['🙂 Edit', '🙂 Edit', '📄 Details']
      element.append('Buttons with and without href should have the same icon spacing.')
    })
    const inline = create('div', (element) => {
      element.className = 'card-demo-inline'
    })
    inline.append(iconButton('Cancel'), iconButton('Confirm'))
    const regression = create('antdwc-card', (element) => {
      element.title = '#57896 regression minimum case'
      element.append(inline)
    })
    const stack = create('div', (element) => {
      element.className = 'card-demo-stack'
    })
    stack.append(extraCard, actionCard, regression)
    return stack
  },
}
