import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

type Item = { content: string; color?: string; state?: 'done' | 'failed' }

const items: Item[] = [
  { content: 'Create a services site 2015-09-01', state: 'done' },
  { content: 'Solve initial network problems 2015-09-01', state: 'done' },
  { content: 'Technical testing 2015-09-01', color: 'red', state: 'failed' },
  { content: 'Network problems being solved 2015-09-01' },
]

const code = `const items = [
  { content: 'Create a services site 2015-09-01', state: 'done' },
  { content: 'Solve initial network problems 2015-09-01', state: 'done' },
  { content: 'Technical testing 2015-09-01', color: 'red', state: 'failed' },
  { content: 'Network problems being solved 2015-09-01' },
]

return create('antdwc-timeline', element => {
  element.items = items
  element.dotRender = ({ index }) => {
    const state = items[index]?.state
    if (state === 'done') return '✓'
    if (state === 'failed') return '✕'
    return ''
  }
})`

/** A function prop returns a VueNode per row; empty return falls back to the item dot. */
export const dotRenderTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'dot-render',
  title: '自定义渲染函数',
  description: 'dotRender 按 index 返回文本符号，空字符串回退到默认圆点。',
  code,
  render: () => create('antdwc-timeline', (element) => {
    element.items = items
    element.dotRender = ({ index }) => {
      const state = items[index]?.state
      if (state === 'done') return '✓'
      if (state === 'failed') return '✕'
      return ''
    }
  }),
}
