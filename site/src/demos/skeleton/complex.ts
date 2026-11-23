import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const element = create('antdwc-skeleton', node => {
  node.avatar = true
  node.paragraph = {rows: 4}
})

return element`

export const complexSkeletonDemo: DemoDefinition = {
  component: 'skeleton',
  slug: 'complex',
  title: '复杂的组合',
  description: '`avatar=true` 加 `paragraph={rows:4}`，头像与四行段落组合。',
  code,
  render: () =>
    create('antdwc-skeleton', (element) => {
      element.avatar = true
      element.paragraph = {rows: 4}
    }),
}
