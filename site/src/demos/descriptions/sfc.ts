import { borderedItems, createDescriptions } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const element = create('antdwc-descriptions', node => {
  node.bordered = true
  node.items = [
    { key: '1', label: 'Product', content: 'Cloud Database' },
    { key: '2', label: 'Billing Mode', content: 'Prepaid' },
    { key: '3', label: 'Automatic Renewal', content: 'YES' },
    { key: '4', label: 'Order time', content: '2018-04-24 18:00:00' },
    { key: '5', label: 'Usage Time', content: '2019-04-24 18:00:00', span: 2 },
    { key: '6', label: 'Status', content: 'running', span: 3 },
    { key: '7', label: 'Negotiated Amount', content: '$80.00' },
    { key: '8', label: 'Discount', content: '$20.00' },
    { key: '9', label: 'Official Receipts', content: '$60.00' },
    { key: '10', label: 'Config Info', content: 'Data disk type: MongoDB · Database version: 3.4 · Package: dds.mongo.mid' },
  ]
})
element.append(slot('title', 'User Info'))
return element`

/** No antdwc-descriptions-item child element: the upstream SFC list is expressed
 *  through `items`; multi-line content collapses to a single text line. */
export const sfcDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: 'sfc',
  title: '子组件模式',
  description: 'WC 没有 descriptions-item 子元素，用 items 等价表达。',
  code,
  render: () => createDescriptions(borderedItems, { title: 'User Info', bordered: true }),
}
