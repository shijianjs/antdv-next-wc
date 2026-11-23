import type {TextProps} from 'antdv-next/dist/typography/index'
import type {DemoDefinition} from '../../docs/demo/types'
import {link, stack, text} from './shared'
import './typography-demo.css'

const entries: Array<[string, TextProps]> = [
  ['Antdv Next (default)', {}],
  ['Antdv Next (secondary)', {type: 'secondary'}],
  ['Antdv Next (success)', {type: 'success'}],
  ['Antdv Next (warning)', {type: 'warning'}],
  ['Antdv Next (danger)', {type: 'danger'}],
  ['Antdv Next (disabled)', {disabled: true}],
  ['Antdv Next (mark)', {mark: true}],
  ['Antdv Next (code)', {code: true}],
  ['Antdv Next (keyboard)', {keyboard: true}],
  ['Antdv Next (underline)', {underline: true}],
  ['Antdv Next (delete)', {delete: true}],
  ['Antdv Next (strong)', {strong: true}],
  ['Antdv Next (italic)', {italic: true}],
]

const code = `const stack = create('div', element => {
  element.className = 'typography-stack'
})
const list = [
  ['Antdv Next (default)', {}],
  ['Antdv Next (secondary)', {type: 'secondary'}],
  ['Antdv Next (success)', {type: 'success'}],
  ['Antdv Next (warning)', {type: 'warning'}],
  ['Antdv Next (danger)', {type: 'danger'}],
  ['Antdv Next (disabled)', {disabled: true}],
  ['Antdv Next (mark)', {mark: true}],
  ['Antdv Next (code)', {code: true}],
  ['Antdv Next (keyboard)', {keyboard: true}],
  ['Antdv Next (underline)', {underline: true}],
  ['Antdv Next (delete)', {delete: true}],
  ['Antdv Next (strong)', {strong: true}],
  ['Antdv Next (italic)', {italic: true}],
]

list.forEach(([content, props]) => {
  stack.append(create('antdwc-typography-text', element => {
    Object.assign(element, props)
    element.append(content)
  }))
})
stack.append(create('antdwc-typography-link', element => {
  element.href = 'https://ant.design'
  element.target = '_blank'
  element.append('Antdv Next (Link)')
}))

return stack`

function render(): HTMLElement {
  return stack([
    ...entries.map(([content, props]) => text(content, props)),
    link('Antdv Next (Link)', {href: 'https://ant.design', target: '_blank'}),
  ])
}

export const textTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'text',
  title: '文本与超链接',
  description: '`type` 五种语义色 + `disabled` / `mark` / `code` / `keyboard` / `underline` / `delete` / `strong` / `italic` 全部走组件布尔 prop。',
  code,
  render,
}
