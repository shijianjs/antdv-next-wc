import { createDescriptions, userInfoItems } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const items = [
  { key: '1', label: 'UserName', content: 'Zhou Maomao' },
  { key: '2', label: 'Telephone', content: '1810000000' },
  { key: '3', label: 'Live', content: 'Hangzhou, Zhejiang' },
  { key: '4', label: 'Remark', content: 'empty' },
  { key: '5', label: 'Address', content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China' },
]

const element = create('antdwc-descriptions')
element.items = items
element.append(slot('title', 'User Info'))
return element`

export const basicDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: 'basic',
  title: '基本',
  description: 'title 走命名插槽，数据走 items。',
  code,
  render: () => createDescriptions(userInfoItems, { title: 'User Info' }),
}
