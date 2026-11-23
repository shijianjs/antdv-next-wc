import { create } from '../../dom'
import { createDescriptions } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { key: '1', label: 'Product', content: 'Cloud Database' },
  { key: '2', label: 'Billing Mode', content: 'Prepaid' },
  { key: '3', label: 'Automatic Renewal', content: 'YES' },
]

const code = `const items = [
  { key: '1', label: 'Product', content: 'Cloud Database' },
  { key: '2', label: 'Billing Mode', content: 'Prepaid' },
  { key: '3', label: 'Automatic Renewal', content: 'YES' },
]

const first = create('antdwc-descriptions', node => {
  node.items = items
  node.bordered = true
  node.size = 'small'
  node.styles = { label: { color: '#000' } }
})
first.append(slot('title', 'User Info'))

const second = create('antdwc-descriptions', node => {
  node.items = items
  node.bordered = true
  node.size = 'large'
  node.styles = info => info.props.size === 'large' ? {
    root: { borderRadius: '8px', border: '1px solid #CDC1FF' },
    label: { color: '#A294F9' },
  } : {}
})
second.append(slot('title', 'User Info'))

return create('antdwc-flex', node => {
  node.vertical = true
  node.gap = 'medium'
  node.append(first, second)
})`

export const styleClassDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: 'style-class',
  title: '样式与类名',
  description: '固定 styles 与按 size 的函数 styles 各一张；classes 不参与。',
  code,
  render: () => {
    const first = createDescriptions(items, {
      title: 'User Info',
      bordered: true,
      size: 'small',
      styles: { label: { color: '#000' } },
    })
    const second = createDescriptions(items, {
      title: 'User Info',
      bordered: true,
      size: 'large',
      styles: (info: { props: { size?: string } }) => info.props.size === 'large' ? {
        root: { borderRadius: '8px', border: '1px solid #CDC1FF' },
        label: { color: '#A294F9' },
      } : {},
    })
    return create('antdwc-flex', (node) => {
      node.vertical = true
      node.gap = 'medium'
      node.append(first, second)
    })
  },
}
