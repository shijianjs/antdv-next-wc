import type {DemoDefinition} from '../../docs/demo/types'
import {row, tag} from './shared'
import './tag-demo.css'

const code = `const tag = (label, options = {}) => {
  const element = create('antdwc-tag')
  if (options.closable !== undefined) element.closable = options.closable
  if (options.closeIcon !== undefined) element.append(slot('closeIcon', options.closeIcon))
  element.append(label)
  return element
}

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'tag-demo-row'
  })
  element.append(...children)
  return element
}

return row(
  tag('Tag 1', {closable: true, closeIcon: '关闭'}),
  tag('Tag 2', {closable: true, closeIcon: '\\u2297'}),
)`

export const customizeTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'customize',
  title: '自定义关闭按钮',
  description: 'closeIcon 可以是文字，也可以是插槽里的任意节点。',
  code,
  render: () =>
    row(
      tag('Tag 1', {closable: true, closeIcon: '关闭'}),
      tag('Tag 2', {closable: true, closeIcon: '⊛'}),
    ),
}
