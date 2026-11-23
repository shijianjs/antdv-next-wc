import { create, slot } from '../../dom'
import { borderedItems, createDescriptions } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const customItems = [
  { key: '1', label: 'Product', content: 'Cloud Database' },
  { key: '2', label: 'Billing', content: 'Prepaid' },
  { key: '3', label: 'Time', content: '18:00:00' },
  { key: '4', label: 'Amount', content: '$80.00' },
  { key: '5', label: 'Discount', content: '$20.00' },
  { key: '6', label: 'Official', content: '$60.00' },
]

const code = `const bordered = create('antdwc-descriptions', node => {
  node.items = [
    { key: '1', label: 'Product', content: 'Cloud Database' },
    { key: '2', label: 'Billing Mode', content: 'Prepaid' },
    { key: '3', label: 'Automatic Renewal', content: 'YES' },
    { key: '4', label: 'Order time', content: '2018-04-24 18:00:00' },
    { key: '5', label: 'Usage Time', content: '2019-04-24 18:00:00', span: 2 },
    { key: '6', label: 'Status', content: 'running', span: 3 },
  ]
  node.bordered = true
  node.size = 'large'
})
bordered.append(slot('title', 'User Info'))

const plain = create('antdwc-descriptions', node => {
  node.items = [
    { key: '1', label: 'Product', content: 'Cloud Database' },
    { key: '2', label: 'Billing', content: 'Prepaid' },
    { key: '3', label: 'Time', content: '18:00:00' },
    { key: '4', label: 'Amount', content: '$80.00' },
    { key: '5', label: 'Discount', content: '$20.00' },
    { key: '6', label: 'Official', content: '$60.00' },
  ]
  node.size = 'large'
})
plain.append(slot('title', 'Custom Size'))
plain.append(slot('extra', create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Edit')
})))

const segmented = create('antdwc-segmented', node => {
  node.options = ['large', 'medium', 'small']
  node.value = 'large'
})
segmented.addEventListener('antdwc-update-value', event => {
  bordered.size = event.detail
  plain.size = event.detail
})

return create('antdwc-flex', node => {
  node.vertical = true
  node.gap = 'medium'
  node.append(segmented, bordered, plain)
})`

export const sizeDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: 'size',
  title: '尺寸',
  description: 'Segmented 同时驱动两张表的 large / medium / small。',
  code,
  render: () => {
    const bordered = createDescriptions(borderedItems, { title: 'User Info', bordered: true, size: 'large' })
    const plain = createDescriptions(customItems, { title: 'Custom Size', size: 'large' })
    plain.append(slot('extra', create('antdwc-button', (button) => {
      button.type = 'primary'
      button.append('Edit')
    })))
    const segmented = create('antdwc-segmented', (node) => {
      node.options = ['large', 'medium', 'small']
      node.value = 'large'
    })
    segmented.addEventListener('antdwc-update-value', (event) => {
      const size = (event as CustomEvent).detail as string
      bordered.size = size as typeof bordered.size
      plain.size = size as typeof plain.size
    })
    return create('antdwc-flex', (node) => {
      node.vertical = true
      node.gap = 'medium'
      node.append(segmented, bordered, plain)
    })
  },
}
