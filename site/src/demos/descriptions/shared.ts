import { create, slot } from '../../dom'

export const userInfoItems = [
  { key: '1', label: 'UserName', content: 'Zhou Maomao' },
  { key: '2', label: 'Telephone', content: '1810000000' },
  { key: '3', label: 'Live', content: 'Hangzhou, Zhejiang' },
  { key: '4', label: 'Remark', content: 'empty' },
  { key: '5', label: 'Address', content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China' },
]

export const borderedItems = [
  { key: '1', label: 'Product', content: 'Cloud Database' },
  { key: '2', label: 'Billing Mode', content: 'Prepaid' },
  { key: '3', label: 'Automatic Renewal', content: 'YES' },
  { key: '4', label: 'Order time', content: '2018-04-24 18:00:00' },
  { key: '5', label: 'Usage Time', content: '2019-04-24 18:00:00', span: 2 },
  { key: '6', label: 'Status', content: 'running', span: 3 },
  { key: '7', label: 'Negotiated Amount', content: '$80.00' },
  { key: '8', label: 'Discount', content: '$20.00' },
  { key: '9', label: 'Official Receipts', content: '$60.00' },
  {
    key: '10',
    label: 'Config Info',
    content: 'Data disk type: MongoDB · Database version: 3.4 · Package: dds.mongo.mid · Storage: 10 GB · Replication factor: 3 · Region: East China 1',
  },
]

export function createDescriptions(
  items: Array<Record<string, unknown>>,
  options: { title?: string; bordered?: boolean; size?: string; layout?: string; column?: number | Record<string, number>; styles?: unknown } = {},
): HTMLElementTagNameMap['antdwc-descriptions'] {
  const element = create('antdwc-descriptions', (host) => {
    host.items = items as typeof host.items
    if (options.bordered !== undefined) host.bordered = options.bordered
    if (options.size) host.size = options.size as typeof host.size
    if (options.layout) host.layout = options.layout as typeof host.layout
    if (options.column) host.column = options.column as typeof host.column
    if (options.styles) host.styles = options.styles as typeof host.styles
  })
  if (options.title) element.append(slot('title', options.title))
  return element
}
