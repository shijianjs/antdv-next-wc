import { borderedItems, createDescriptions } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const items = [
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

const element = create('antdwc-descriptions', node => {
  node.items = items
  node.bordered = true
})
element.append(slot('title', 'User Info'))
return element`

/** index 5 used a Badge in the upstream contentRender slot; WC has no such slot,
 *  so that content stays the text "running". */
export const borderDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: 'border',
  title: '带边框',
  description: 'bordered 表格形态；第 6 项的 Badge 用 “running” 文本代替，因为 WC 没有 contentRender 插槽。',
  code,
  render: () => createDescriptions(borderedItems, { title: 'User Info', bordered: true }),
}
