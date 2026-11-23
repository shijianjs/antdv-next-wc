import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-breadcrumb', element => {
  element.items = [
    { title: '🏠', href: '' },
    { title: '👤 Application List', href: '' },
    { title: 'Application' },
  ]
})`

/** The icon package is not wrapped; emoji stands in for HomeOutlined/UserOutlined. */
export const withIconBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: 'withIcon',
  title: '带图标',
  description: '图标包未包装，用 emoji 占位，其余结构与官方一致。',
  code,
  render: () => create('antdwc-breadcrumb', (element) => {
    element.items = [
      { title: '🏠', href: '' },
      { title: '👤 Application List', href: '' },
      { title: 'Application' },
    ]
  }),
}
