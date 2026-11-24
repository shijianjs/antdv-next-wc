import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const makeGroup = (trigger, end, icon) => create('antdwc-float-button-group', element => {
  element.trigger = trigger
  element.type = 'primary'
  element.shape = trigger === 'click' ? 'square' : 'circle'
  element.styles = {root: {position: 'absolute', insetInlineEnd: end + 'px', insetBlockEnd: '24px'}}
  element.append(
    slot('icon', icon),
    create('antdwc-float-button'),
    create('antdwc-float-button', button => { button.icon = '💬' }),
  )
})
const stage = create('div', element => {
  element.className = 'float-button-group-stage'
  element.append(makeGroup('click', 24, '☰'), makeGroup('hover', 94, '?'))
})
return stage`

export const groupMenuFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'group-menu',
  title: '菜单模式',
  description: 'trigger=click 与 trigger=hover 两种展开方式；默认收起，点开或悬停查看列表。',
  code,
  render: () => {
    const makeGroup = (trigger: 'click' | 'hover', end: number, icon: string): HTMLElement =>
      create('antdwc-float-button-group', (element) => {
        element.trigger = trigger
        element.type = 'primary'
        element.shape = trigger === 'click' ? 'square' : 'circle'
        element.styles = {root: at(end, 24)}
        element.append(
          slot('icon', icon),
          create('antdwc-float-button'),
          create('antdwc-float-button', (button) => { button.icon = '💬' }),
        )
      })
    return stage([makeGroup('click', 24, '☰'), makeGroup('hover', 94, '?')], 'float-button-group-stage')
  },
}
