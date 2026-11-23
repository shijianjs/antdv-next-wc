import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const menu = {
  items: [
    { key: '1', label: 'General' },
    { key: '2', label: 'Layout' },
    { key: '3', label: 'Navigation' },
  ]
}

return create('antdwc-breadcrumb', element => {
  element.separator = ''
  element.items = [
    { title: 'Antdv Next' },
    { type: 'separator', separator: '>' },
    { title: 'Component', href: '' },
    { type: 'separator' },
    { title: 'General', href: '', menu },
    { type: 'separator' },
    { title: 'Button' },
  ]
})`

/** WC has no antdwc-breadcrumb-item / antdwc-breadcrumb-separator elements, so the
 *  same structure is expressed through `items`; popup labels stay plain text. */
export const sfcBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: 'sfc',
  title: '子组件模式',
  description: 'WC 没有 breadcrumb-item/separator 子元素，用 items 等价表达同一结构。',
  code,
  render: () => create('antdwc-breadcrumb', (element) => {
    element.separator = ''
    element.items = [
      { title: 'Antdv Next' },
      { type: 'separator' as const, separator: '>' },
      { title: 'Component', href: '' },
      { type: 'separator' as const },
      {
        title: 'General',
        href: '',
        menu: {
          items: [
            { key: '1', label: 'General' },
            { key: '2', label: 'Layout' },
            { key: '3', label: 'Navigation' },
          ],
        },
      },
      { type: 'separator' as const },
      { title: 'Button' },
    ]
  }),
}
