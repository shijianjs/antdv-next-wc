import { createDescriptions } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { key: '1', label: 'UserName', content: 'Zhou Maomao' },
  { key: '2', label: 'Telephone', content: '1810000000' },
  { key: '3', label: 'Live', content: 'Hangzhou, Zhejiang' },
  { key: '4', label: 'Address', span: 2, content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China' },
  { key: '5', label: 'Remark', content: 'empty' },
]

const code = `const items = [
  { key: '1', label: 'UserName', content: 'Zhou Maomao' },
  { key: '2', label: 'Telephone', content: '1810000000' },
  { key: '3', label: 'Live', content: 'Hangzhou, Zhejiang' },
  { key: '4', label: 'Address', span: 2, content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China' },
  { key: '5', label: 'Remark', content: 'empty' },
]

const element = create('antdwc-descriptions', node => {
  node.items = items
  node.layout = 'vertical'
})
element.append(slot('title', 'User Info'))
return element`

export const verticalDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: 'vertical',
  title: '垂直',
  description: 'layout="vertical"，标签在内容上方。',
  code,
  render: () => createDescriptions(items, { title: 'User Info', layout: 'vertical' }),
}
