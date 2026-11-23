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
  element.items = [
    { title: 'Antdv Next' },
    { title: 'Component', href: '' },
    { title: 'General', href: '', menu },
    { title: 'Button' },
  ]
})`

/** Menu labels are plain strings here: the WC breadcrumb has no menuLabelRender slot
 *  to inject anchors, so links inside the popup are not reproduced. */
export const overlayBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: 'overlay',
  title: '带下拉菜单',
  description: '末级节点挂 menu，悬停出现下拉；菜单项是纯文本，没有外链锚点。',
  code,
  render: () => create('antdwc-breadcrumb', (element) => {
    element.items = [
      { title: 'Antdv Next' },
      { title: 'Component', href: '' },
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
      { title: 'Button' },
    ]
  }),
}
