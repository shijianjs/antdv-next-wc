import type {DemoDefinition} from '../../docs/demo/types'
import {stack, title} from './shared'
import './typography-demo.css'

const code = `const stack = create('div', element => {
  element.className = 'typography-stack'
})
for (let level = 1; level <= 5; level += 1) {
  stack.append(create('antdwc-typography-title', element => {
    element.level = level
    element.append('h' + level + '. Antdv Next')
  }))
}
return stack`

function render(): HTMLElement {
  return stack(Array.from({length: 5}, (_, index) => title(`h${index + 1}. Antdv Next`, {level: (index + 1) as 1 | 2 | 3 | 4 | 5})))
}

export const titleTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'title',
  title: '标题',
  description: '`level` 1–5 映射到 `h1`–`h5`，由组件的 `component` 解析决定，宿主只负责 block 盒。',
  code,
  render,
}
