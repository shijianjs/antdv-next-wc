import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const stage = create('div', element => { element.className = 'float-button-group-stage' })
const dot = create('antdwc-float-button', element => {
  element.shape = 'circle'
  element.badge = {dot: true}
  element.styles = {root: {position: 'absolute', insetInlineEnd: '164px', insetBlockEnd: '24px'}}
})
const first = create('antdwc-float-button-group', element => {
  element.shape = 'circle'
  element.styles = {root: {position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'}}
  const custom = create('antdwc-float-button', button => {
    button.badge = {count: 5, color: 'blue'}
    button.tooltip = 'Custom badge color'
  })
  element.append(custom, create('antdwc-float-button', button => { button.badge = {count: 5} }))
})
const second = create('antdwc-float-button-group', element => {
  element.shape = 'circle'
  element.styles = {root: {position: 'absolute', insetInlineEnd: '94px', insetBlockEnd: '24px'}}
  const icon = create('antdwc-float-button', button => {
    button.badge = {count: 12}
    button.icon = '?'
  })
  const overflow = create('antdwc-float-button', button => { button.badge = {count: 123, overflowCount: 999} })
  const backTop = create('antdwc-float-button-back-top', button => {
    button.visibilityHeight = 0
    button.target = () => stage
  })
  element.append(icon, overflow, backTop)
})
stage.append(dot, first, second)
return stage`

export const badgeFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'badge',
  title: '徽标',
  description: 'badge 支持 dot / count / color / overflowCount；组内 BackTop 的 target 仍是舞台。',
  code,
  render: () => {
    const wrapper = stage([], 'float-button-group-stage')
    const dot = create('antdwc-float-button', (element) => {
      element.shape = 'circle'
      element.badge = {dot: true}
      element.styles = {root: at(164, 24)}
    })
    const first = create('antdwc-float-button-group', (element) => {
      element.shape = 'circle'
      element.styles = {root: at(24, 24)}
      const custom = create('antdwc-float-button', (button) => {
        button.badge = {count: 5, color: 'blue'}
        button.tooltip = 'Custom badge color'
      })
      element.append(custom, create('antdwc-float-button', (button) => { button.badge = {count: 5} }))
    })
    const second = create('antdwc-float-button-group', (element) => {
      element.shape = 'circle'
      element.styles = {root: at(94, 24)}
      const icon = create('antdwc-float-button', (button) => {
        button.badge = {count: 12}
        button.icon = '?'
      })
      const overflow = create('antdwc-float-button', (button) => { button.badge = {count: 123, overflowCount: 999} })
      const backTop = create('antdwc-float-button-back-top', (button) => {
        button.visibilityHeight = 0
        button.target = () => wrapper
      })
      element.append(icon, overflow, backTop)
    })
    wrapper.append(dot, first, second)
    return wrapper
  },
}
