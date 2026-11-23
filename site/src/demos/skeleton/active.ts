import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const element = create('antdwc-skeleton', node => {
  node.active = true
})

return element`

export const activeSkeletonDemo: DemoDefinition = {
  component: 'skeleton',
  slug: 'active',
  title: '动画效果',
  description: '`active=true` 给骨架元素加流光动画。',
  code,
  render: () => create('antdwc-skeleton', (element) => { element.active = true }),
}
