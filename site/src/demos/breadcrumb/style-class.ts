import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const items = [
  { title: 'Antdv Next' },
  { title: 'Component' },
  { title: 'Breadcrumb' },
]

const fixedStyles = {
  root: { border: '1px solid #f0f0f0', padding: '8px', borderRadius: '4px' },
  item: { color: '#1890ff' },
  separator: { color: 'rgba(0, 0, 0, 0.45)' },
}

const variableStyles = info => {
  const count = (info.props.items || []).length
  if (count > 2) {
    return {
      root: { border: '1px solid #F5EFFF', padding: '8px', borderRadius: '4px' },
      item: { color: '#8F87F1' },
    }
  }
  return {}
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-breadcrumb', item => {
      item.items = items.slice(0, 2)
      item.styles = fixedStyles
    }),
    create('antdwc-breadcrumb', item => {
      item.items = items
      item.styles = variableStyles
    }),
  )
})`

/** styles accepts an object or a function of the current props; `classes` land in
 *  the shadow tree and are not reproduced here. */
export const styleClassBreadcrumbDemo: DemoDefinition = {
  component: 'breadcrumb',
  slug: 'style-class',
  title: '样式与类名',
  description: '一个固定 styles，一个按 items 数量的函数 styles；classes 不参与。',
  code,
  render: () => {
    const items = [
      { title: 'Antdv Next' },
      { title: 'Component' },
      { title: 'Breadcrumb' },
    ]
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-breadcrumb', (item) => {
          item.items = items.slice(0, 2)
          item.styles = {
            root: { border: '1px solid #f0f0f0', padding: '8px', borderRadius: '4px' },
            item: { color: '#1890ff' },
            separator: { color: 'rgba(0, 0, 0, 0.45)' },
          }
        }),
        create('antdwc-breadcrumb', (item) => {
          item.items = items
          item.styles = (info) => {
            const count = info.props.items?.length ?? 0
            if (count > 2) {
              return {
                root: { border: '1px solid #F5EFFF', padding: '8px', borderRadius: '4px' },
                item: { color: '#8F87F1' },
              }
            }
            return {}
          }
        }),
      )
    })
  },
}
