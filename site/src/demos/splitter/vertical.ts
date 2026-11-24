import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { splitterBox, splitterPanel } from './shared'

const code = `const panel = (label) => {
  const title = create('antdwc-typography-title', element => {
    element.level = 5
    element.type = 'secondary'
    element.append(label)
  })
  return create('div', element => { element.append(title) })
}

const styles = {
  root: { height: '300px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
  panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
}

return create('antdwc-splitter', element => {
  element.orientation = 'vertical'
  element.styles = styles
  element.append(panel('First'), panel('Second'))
})`

/** `orientation=vertical` stacks the same dragger between two rows. */
export const verticalSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'vertical',
  title: '垂直',
  description: 'orientation=vertical 将两个面板上下分割，高度 300px。',
  code,
  render: () => {
    const styles = splitterBox(300)
    return create('antdwc-splitter', (element) => {
      element.orientation = 'vertical'
      element.styles = styles
      element.append(splitterPanel('First'), splitterPanel('Second'))
    })
  },
}
