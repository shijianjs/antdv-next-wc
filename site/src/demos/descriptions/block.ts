import { createDescriptions } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { label: 'UserName', content: 'Zhou Maomao' },
  { label: 'Live', span: 'filled' as const, content: 'Hangzhou, Zhejiang' },
  { label: 'Remark', span: 'filled' as const, content: 'empty' },
  { label: 'Address', span: 1 as const, content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China' },
]

const code = `const items = [
  { label: 'UserName', content: 'Zhou Maomao' },
  { label: 'Live', span: 'filled', content: 'Hangzhou, Zhejiang' },
  { label: 'Remark', span: 'filled', content: 'empty' },
  { label: 'Address', span: 1, content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China' },
]

const element = create('antdwc-descriptions', node => {
  node.items = items
  node.bordered = true
})
element.append(slot('title', 'User Info'))
return element`

export const blockDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: 'block',
  title: '整行',
  description: 'span="filled" 自动填满当前行。',
  code,
  render: () => createDescriptions(items, { title: 'User Info', bordered: true }),
}
