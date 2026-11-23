import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-empty')`

/** No props: the component supplies its default illustration and description. */
export const basicEmptyDemo: DemoDefinition = {
  component: 'empty',
  slug: 'basic',
  title: '基本',
  description: '默认插图与描述都由组件提供。',
  code,
  render: () => create('antdwc-empty'),
}
