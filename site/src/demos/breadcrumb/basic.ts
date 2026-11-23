import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-breadcrumb', element => {
  element.items = [
    { title: 'Home' },
    { title: 'Application Center', href: '' },
    { title: 'Application List', href: '' },
    { title: 'An Application' },
  ]
})`

export const basicBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: 'basic',
  title: '基本',
  description: '最简路径，最后一项通常不带链接。',
  code,
  render: () => create('antdwc-breadcrumb', (element) => {
    element.items = [
      { title: 'Home' },
      { title: 'Application Center', href: '' },
      { title: 'Application List', href: '' },
      { title: 'An Application' },
    ]
  }),
}
