import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-breadcrumb', element => {
  element.separator = ''
  element.items = [
    { title: 'Location' },
    { type: 'separator', separator: ':' },
    { href: '', title: 'Application Center' },
    { type: 'separator' },
    { href: '', title: 'Application List' },
    { type: 'separator' },
    { title: 'An Application' },
  ]
})`

export const separatorComponentBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: 'separator-component',
  title: '独立分隔符',
  description: 'items 里插入 type: "separator" 的独立节点，可单独换字符。',
  code,
  render: () => create('antdwc-breadcrumb', (element) => {
    element.separator = ''
    element.items = [
      { title: 'Location' },
      { type: 'separator' as const, separator: ':' },
      { href: '', title: 'Application Center' },
      { type: 'separator' as const },
      { href: '', title: 'Application List' },
      { type: 'separator' as const },
      { title: 'An Application' },
    ]
  }),
}
