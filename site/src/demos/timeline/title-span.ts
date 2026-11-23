import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { title: '05:10', content: 'Create a services' },
  { title: '09:03', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
  { title: '11:28', content: 'Network problems being solved' },
]

const code = `const items = [
  { title: '05:10', content: 'Create a services' },
  { title: '09:03', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
  { title: '11:28', content: 'Network problems being solved' },
]

const heading = text => create('antdwc-typography-title', element => {
  element.level = 5
  element.className = 'timeline-demo-heading'
  element.append(text)
})

const timeline = (titleSpan, mode) => create('antdwc-timeline', element => {
  element.items = items
  element.titleSpan = titleSpan
  if (mode) element.mode = mode
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    heading('titleSpan = 100px'),
    timeline('100px'),
    heading('titleSpan = 25%'),
    timeline('25%'),
    heading('titleSpan = 18, mode = end'),
    timeline(18, 'end'),
  )
})`

/** titleSpan accepts px / percentage / number; numeric values are closest to a flex basis. */
export const titleSpanTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'title-span',
  title: '标题占比',
  description: '三种 titleSpan 形态：100px、25%、数值 18 配 mode=end。',
  code,
  render: () => {
    const heading = (text: string) =>
      create('antdwc-typography-title', (element) => {
        element.level = 5
        element.className = 'timeline-demo-heading'
        element.append(text)
      })
    const timeline = (titleSpan: string | number, mode?: 'end') =>
      create('antdwc-timeline', (element) => {
        element.items = items
        element.titleSpan = titleSpan
        if (mode) element.mode = mode
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        heading('titleSpan = 100px'),
        timeline('100px'),
        heading('titleSpan = 25%'),
        timeline('25%'),
        heading('titleSpan = 18, mode = end'),
        timeline(18, 'end'),
      )
    })
  },
}
