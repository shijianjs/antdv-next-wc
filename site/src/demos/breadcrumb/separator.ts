import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-breadcrumb', element => {
  element.separator = '>'
  element.items = [
    { title: 'Home' },
    { title: 'Application Center', href: '' },
    { title: 'Application List', href: '' },
    { title: 'An Application' },
  ]
})`

export const separatorBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: 'separator',
  title: '分隔符',
  description: 'separator=">" 替换默认斜杠。',
  code,
  render: () => create('antdwc-breadcrumb', (element) => {
    element.separator = '>'
    element.items = [
      { title: 'Home' },
      { title: 'Application Center', href: '' },
      { title: 'Application List', href: '' },
      { title: 'An Application' },
    ]
  }),
}
