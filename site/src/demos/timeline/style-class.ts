import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { title: '2015-09-01', content: 'Create a services site' },
  { title: '2015-09-01 09:12:11', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
]

const code = `const items = [
  { title: '2015-09-01', content: 'Create a services site' },
  { title: '2015-09-01 09:12:11', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-timeline', timeline => {
      timeline.items = items
      timeline.orientation = 'horizontal'
      timeline.classes = { root: 'timeline-demo-root' }
      timeline.styles = { itemIcon: { borderColor: '#1890ff' } }
    }),
    create('antdwc-timeline', timeline => {
      timeline.items = items
      timeline.orientation = 'vertical'
      timeline.classes = { root: 'timeline-demo-root' }
      timeline.styles = info => info?.props?.orientation === 'vertical'
        ? {
            root: { padding: '10px 6px', border: '1px solid #A294F9' },
            itemIcon: { borderColor: '#A294F9' },
          }
        : {}
    }),
  )
})`

/** `classes` cannot cross the shadow root; the visible frame is done with `styles`. */
export const styleClassTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'style-class',
  title: '自定义语义化样式',
  description: '横向用对象 styles，纵向用函数 styles；classes 仅保留 API 形态。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'medium'
    element.append(
      create('antdwc-timeline', (timeline) => {
        timeline.items = items
        timeline.orientation = 'horizontal'
        timeline.classes = { root: 'timeline-demo-root' }
        timeline.styles = { itemIcon: { borderColor: '#1890ff' } }
      }),
      create('antdwc-timeline', (timeline) => {
        timeline.items = items
        timeline.orientation = 'vertical'
        timeline.classes = { root: 'timeline-demo-root' }
        timeline.styles = (info) =>
          info?.props?.orientation === 'vertical'
            ? {
                root: { padding: '10px 6px', border: '1px solid #A294F9' },
                itemIcon: { borderColor: '#A294F9' },
              }
            : {}
      }),
    )
  }),
}
