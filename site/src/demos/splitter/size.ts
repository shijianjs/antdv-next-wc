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

const styles = {
  root: { height: '200px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
  panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
}

return create('antdwc-splitter', element => {
  element.styles = styles
  element.append(
    panel('First', { defaultSize: '40%', min: '20%', max: '70%' }),
    panel('Second'),
  )
})`

/** `defaultSize` / `min` / `max` travel as panel properties before cloning. */
export const sizeSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'size',
  title: '基础用法',
  description: 'defaultSize=40% 起始，min 20% / max 70% 限制拖动范围；面板内容由 styles.panel 居中。',
  code,
  render: () => {
    const styles = splitterBox(200)
    return create('antdwc-splitter', (element) => {
      element.styles = styles
      element.append(
        splitterPanel('First', { defaultSize: '40%', min: '20%', max: '70%' }),
        splitterPanel('Second'),
      )
    })
  },
}
