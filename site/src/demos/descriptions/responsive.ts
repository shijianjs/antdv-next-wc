import { createDescriptions } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { label: 'Product', content: 'Cloud Database' },
  { label: 'Billing', content: 'Prepaid' },
  { label: 'Time', content: '18:00:00' },
  { label: 'Amount', content: '$80.00' },
  { label: 'Discount', span: { xl: 2, xxl: 2 }, content: '$20.00' },
  { label: 'Official', span: { xl: 2, xxl: 2 }, content: '$60.00' },
  {
    label: 'Config Info',
    span: { xs: 1, sm: 2, md: 3, lg: 3, xl: 2, xxl: 2 },
    content: 'Data disk type: MongoDB · Database version: 3.4 · Package: dds.mongo.mid',
  },
  {
    label: 'Hardware Info',
    span: { xs: 1, sm: 2, md: 3, lg: 3, xl: 2, xxl: 2 },
    content: 'CPU: 6 Core 3.5 GHz · Storage: 10 GB · Replication factor: 3 · Region: East China 1',
  },
]

const code = `const items = [
  { label: 'Product', content: 'Cloud Database' },
  { label: 'Billing', content: 'Prepaid' },
  { label: 'Time', content: '18:00:00' },
  { label: 'Amount', content: '$80.00' },
  { label: 'Discount', span: { xl: 2, xxl: 2 }, content: '$20.00' },
  { label: 'Official', span: { xl: 2, xxl: 2 }, content: '$60.00' },
  { label: 'Config Info', span: { xs: 1, sm: 2, md: 3, lg: 3, xl: 2, xxl: 2 }, content: 'Data disk type: MongoDB · Database version: 3.4 · Package: dds.mongo.mid' },
  { label: 'Hardware Info', span: { xs: 1, sm: 2, md: 3, lg: 3, xl: 2, xxl: 2 }, content: 'CPU: 6 Core 3.5 GHz · Storage: 10 GB · Replication factor: 3 · Region: East China 1' },
]

const element = create('antdwc-descriptions', node => {
  node.items = items
  node.bordered = true
  node.column = { xs: 1, sm: 2, md: 3, lg: 3, xl: 4, xxl: 4 }
})
element.append(slot('title', 'Responsive Descriptions'))
return element`

export const responsiveDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: 'responsive',
  title: '响应式',
  description: 'column 与 span 都按断点对象配置，窄屏自动降列。',
  code,
  render: () => createDescriptions(items, {
    title: 'Responsive Descriptions',
    bordered: true,
    column: { xs: 1, sm: 2, md: 3, lg: 3, xl: 4, xxl: 4 },
  }),
}
