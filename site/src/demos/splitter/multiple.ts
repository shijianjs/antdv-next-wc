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

return create('antdwc-splitter', element => {
  element.styles = {
    root: { height: '200px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
    panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  }
  element.append(
    panel('Panel 1', { collapsible: true }),
    panel('Panel 2', { collapsible: { start: true } }),
    panel('Panel 3'),
  )
})`

/** Three panels, with the middle one collapsible only from its start side. */
export const multipleSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'multiple',
  title: '多面板',
  description: '三面板分割：首块整块可折叠，中块仅 start 侧可折叠。',
  code,
  render: () => {
    const styles = splitterBox(200)
    return create('antdwc-splitter', (element) => {
      element.styles = styles
      element.append(
        splitterPanel('Panel 1', { collapsible: true }),
        splitterPanel('Panel 2', { collapsible: { start: true } }),
        splitterPanel('Panel 3'),
      )
    })
  },
}
