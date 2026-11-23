import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('div', element => {
  element.append(
    'Text',
    create('antdwc-divider', divider => { divider.orientation = 'vertical' }),
    create('a', link => { link.href = '#'; link.append('Link') }),
    create('antdwc-divider', divider => { divider.orientation = 'vertical' }),
    create('a', link => { link.href = '#'; link.append('Link') }),
  )
})`

export const verticalDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: 'vertical',
  title: '垂直分割线',
  description: 'orientation="vertical" 用于行内文本；分隔线本身仍是组件。',
  code,
  render: () =>
    create('div', element => {
      element.className = 'divider-demo-inline'
      element.append(
        'Text',
        create('antdwc-divider', divider => {
          divider.orientation = 'vertical'
        }),
        create('a', link => {
          link.href = '#'
          link.append('Link')
        }),
        create('antdwc-divider', divider => {
          divider.orientation = 'vertical'
        }),
        create('a', link => {
          link.href = '#'
          link.append('Link')
        }),
      )
    }),
}
