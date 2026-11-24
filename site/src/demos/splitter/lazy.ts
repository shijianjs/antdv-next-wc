import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { splitterBox, splitterPanel } from './shared'

const code = `const panel = (label, props = {}) => {
  const title = create('antdwc-typography-title', element => {
    element.level = 5
    element.type = 'secondary'
    element.append(label)
  })
  return create('div', element => {
    Object.assign(element, props)
    element.append(title)
  })
}

const box = height => ({
  root: { height: height + 'px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
  panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
})

const horizontal = create('antdwc-splitter', element => {
  element.lazy = true
  element.styles = box(200)
  element.append(panel('First', { defaultSize: '40%', min: '20%', max: '70%' }), panel('Second'))
})
const vertical = create('antdwc-splitter', element => {
  element.lazy = true
  element.orientation = 'vertical'
  element.styles = box(200)
  element.append(panel('First', { defaultSize: '40%', min: '30%', max: '70%' }), panel('Second'))
})

return create('div', element => {
  element.className = 'splitter-stack'
  element.append(horizontal, vertical)
})`

/** Lazy mode defers size updates until mouse movement; both orientations are covered. */
export const lazySplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'lazy',
  title: '延迟渲染',
  description: 'lazy=true 时拖动只在鼠标移动时更新尺寸；水平与垂直各一组，40% 起始。',
  code,
  render: () => {
    const horizontal = create('antdwc-splitter', (element) => {
      element.lazy = true
      element.styles = splitterBox(200)
      element.append(
        splitterPanel('First', { defaultSize: '40%', min: '20%', max: '70%' }),
        splitterPanel('Second'),
      )
    })
    const vertical = create('antdwc-splitter', (element) => {
      element.lazy = true
      element.orientation = 'vertical'
      element.styles = splitterBox(200)
      element.append(
        splitterPanel('First', { defaultSize: '40%', min: '30%', max: '70%' }),
        splitterPanel('Second'),
      )
    })
    return create('div', (element) => {
      element.className = 'splitter-stack'
      element.append(horizontal, vertical)
    })
  },
}
