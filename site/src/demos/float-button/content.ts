import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const make = (end, content, withIcon) => create('antdwc-float-button', element => {
  element.shape = 'square'
  element.content = content
  element.styles = {root: {position: 'absolute', insetInlineEnd: end + 'px', insetBlockEnd: '24px'}}
  if (withIcon) element.append(slot('icon', '📄'))
})
const stage = create('div', element => {
  element.className = 'float-button-stage'
  element.append(make(24, 'HELP INFO', true), make(94, 'HELP INFO', false), make(164, 'HELP', true))
})
return stage`

export const contentFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'content',
  title: '文字内容',
  description: 'content 只在 square 形状下显示；三个按钮按 24 / 94 / 164 的右偏移排开。',
  code,
  render: () => {
    const make = (end: number, content: string, withIcon: boolean): HTMLElement =>
      create('antdwc-float-button', (element) => {
        element.shape = 'square'
        element.content = content
        element.styles = {root: at(end, 24)}
        if (withIcon) element.append(slot('icon', '📄'))
      })
    return stage([make(24, 'HELP INFO', true), make(94, 'HELP INFO', false), make(164, 'HELP', true)])
  },
}
