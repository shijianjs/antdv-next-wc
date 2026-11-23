import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-breadcrumb', element => {
  element.items = [
    { title: 'Users' },
    { title: ':id', href: '' },
  ]
  element.params = { id: 1 }
})`

export const withParamsBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: 'withParams',
  title: '路由参数',
  description: 'params 会把 :id 替换为 1。',
  code,
  render: () => create('antdwc-breadcrumb', (element) => {
    element.items = [
      { title: 'Users' },
      { title: ':id', href: '' },
    ]
    element.params = { id: 1 }
  }),
}
