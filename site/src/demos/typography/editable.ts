import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './typography-demo.css'

const code = `const stack = create('div', element => {
  element.className = 'typography-stack'
})

const editable = (content, config, tag = 'antdwc-typography-paragraph') => {
  const element = create(tag, node => {
    node.append(content)
    node.editable = {
      ...(typeof config === 'object' ? config : {}),
      onChange: value => node.replaceChildren(value),
    }
  })
  stack.append(element)
  return element
}

editable('This is an editable text.', {tooltip: 'click to edit text'})
editable('Trigger with text.', {tooltip: 'click to edit text', triggerType: ['text']})
editable('Trigger with icon and text.', {tooltip: 'click to edit text', triggerType: ['icon', 'text']})
editable('This is an editable text with limited length.', {
  tooltip: 'click to edit text',
  maxLength: 50,
  autoSize: {maxRows: 5, minRows: 3},
})

for (let level = 1; level <= 5; level += 1) {
  editable('h' + level + '. Antdv Next', true, 'antdwc-typography-title')
  const last = stack.lastElementChild
  last.level = level
  last.styles = {root: {margin: 0}}
}

return stack`

function render(): HTMLElement {
  const stackElement = stack([])
  const editable = (content: string, config: true | Record<string, unknown>, tag: 'antdwc-typography-paragraph' | 'antdwc-typography-title' = 'antdwc-typography-paragraph'): void => {
    const element = document.createElement(tag) as HTMLElement & {editable: unknown; level?: number; styles?: object}
    element.append(content)
    element.editable = {
      ...(typeof config === 'object' ? config : {}),
      onChange: (value: string) => element.replaceChildren(value),
    }
    stackElement.append(element)
  }

  editable('This is an editable text.', {tooltip: 'click to edit text'})
  editable('Trigger with text.', {tooltip: 'click to edit text', triggerType: ['text']})
  editable('Trigger with icon and text.', {tooltip: 'click to edit text', triggerType: ['icon', 'text']})
  editable('This is an editable text with limited length.', {
    tooltip: 'click to edit text',
    maxLength: 50,
    autoSize: {maxRows: 5, minRows: 3},
  })

  for (let level = 1; level <= 5; level += 1) {
    editable(`h${level}. Antdv Next`, true, 'antdwc-typography-title')
    const last = stackElement.lastElementChild as (HTMLElement & {level: number; styles: object}) | null
    if (last) {
      last.level = level
      last.styles = {root: {margin: 0}}
    }
  }

  return stackElement
}

export const editableTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'editable',
  title: '可编辑',
  description: '四段正文分别覆盖默认、`triggerType:["text"]`、`["icon","text"]` 与 `maxLength`；编辑结果经 `editable.onChange` 回写 light DOM。自定义编辑图标未包装，使用默认图标。',
  code,
  render,
}
