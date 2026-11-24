import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const stage = create('div', element => { element.className = 'float-button-group-stage' })
const make = icon => create('antdwc-float-button', element => { if (icon) element.icon = icon })
const backTop = into => create('antdwc-float-button-back-top', element => { element.visibilityHeight = 0; element.target = () => into })
const circle = create('antdwc-float-button-group', element => {
  element.shape = 'circle'
  element.styles = {root: {position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'}}
  element.append(make('?'), make(''), backTop(stage))
})
const square = create('antdwc-float-button-group', element => {
  element.shape = 'square'
  element.styles = {root: {position: 'absolute', insetInlineEnd: '124px', insetBlockEnd: '24px'}}
  element.append(make('?'), make(''), make('↻'), backTop(stage))
})
stage.append(circle, square)
return stage`

export const groupFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'group',
  title: '按钮组',
  description: '组 shape 覆盖内部按钮；组内 BackTop 的 target 指向舞台，不会滚动整页。',
  code,
  render: () => {
    const wrapper = stage([])
    const make = (icon: string): HTMLElement =>
      create('antdwc-float-button', (element) => {
        if (icon) element.icon = icon
      })
    const backTop = (): HTMLElement =>
      create('antdwc-float-button-back-top', (element) => {
        element.visibilityHeight = 0
        element.target = () => wrapper
      })
    const circle = create('antdwc-float-button-group', (element) => {
      element.shape = 'circle'
      element.styles = {root: at(24, 24)}
      element.append(make('?'), make(''), backTop())
    })
    const square = create('antdwc-float-button-group', (element) => {
      element.shape = 'square'
      element.styles = {root: at(124, 24)}
      element.append(make('?'), make(''), make('↻'), backTop())
    })
    wrapper.append(circle, square)
    return wrapper
  },
}
