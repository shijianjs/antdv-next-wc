import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-timeline', element => {
  element.items = [
    { content: '测试' },
    { content: '测试', color: 'red', icon: '🕐' },
  ]
})`

/** Upstream uses `<a-timeline-item>` children; WC Timeline has no item element, so the
 *  same two nodes are declared through `items` and the second keeps its red ring + icon. */
export const sfcTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'sfc',
  title: 'SFC 模式',
  description: '上游用 TimelineItem 子组件；WC 端以 items 表达同一组节点。',
  code,
  render: () => create('antdwc-timeline', (element) => {
    element.items = [
      { content: '测试' },
      { content: '测试', color: 'red', icon: '🕐' },
    ]
  }),
}
