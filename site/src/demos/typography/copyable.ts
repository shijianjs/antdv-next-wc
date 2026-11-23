import type {DemoDefinition} from '../../docs/demo/types'
import {paragraph, stack, text} from './shared'
import './typography-demo.css'

const code = `const stack = create('div', element => {
  element.className = 'typography-stack'
})

const add = (content, copyable) => {
  const element = create('antdwc-typography-paragraph', node => {
    node.copyable = copyable
    node.append(content)
  })
  stack.append(element)
}

add('This is a copyable text.', true)
add('Replace copy text.', {text: 'Hello, Antdv Next!'})
add('Custom copy tooltips.', {tooltips: ['click here', 'you clicked!!']})
add('Hide Copy tooltips.', {tooltips: false})
add('Request copy text.', {text: () => new Promise(resolve => {
  setTimeout(() => resolve('Request text'), 500)
})})

stack.append(create('antdwc-typography-text', element => {
  element.copyable = {text: 'text to be copied'}
}))

return stack`

function render(): HTMLElement {
  return stack([
    paragraph('This is a copyable text.', {copyable: true}),
    paragraph('Replace copy text.', {copyable: {text: 'Hello, Antdv Next!'}}),
    paragraph('Custom copy tooltips.', {copyable: {tooltips: ['click here', 'you clicked!!']}}),
    paragraph('Hide Copy tooltips.', {copyable: {tooltips: false}}),
    paragraph('Request copy text.', {
      copyable: {text: () => new Promise<string>(resolve => setTimeout(() => resolve('Request text'), 500))},
    }),
    text('', {copyable: {text: 'text to be copied'}}),
  ])
}

export const copyableTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'copyable',
  title: '可复制',
  description: '`copyable` 支持 `true`、替换文本、异步 `text()`、隐藏 tooltip。自定义复制图标是 Vue vnode，未包装图标包时只保留默认图标，tooltip 仍可用。',
  code,
  render,
}
