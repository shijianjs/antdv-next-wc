import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {skeleton} from './shared'

const code = `const element = create('antdwc-skeleton')

return element`

export const basicSkeletonDemo: DemoDefinition = {
  component: 'skeleton',
  slug: 'basic',
  title: '基本',
  description: '不带任何配置的 `antdwc-skeleton`，标题 + 默认段落占位。',
  code,
  render: () => skeleton(),
}
