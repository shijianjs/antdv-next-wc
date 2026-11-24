import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { splitterBox, splitterPanel, splitterPanelHost } from './shared'

const code = `const title = label => create('antdwc-typography-title', element => {
  element.level = 5
  element.type = 'secondary'
  element.append(label)
})

const inner = create('antdwc-splitter', element => {
  element.orientation = 'vertical'
  element.styles = {
    root: { height: '300px' },
    panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  }
  const top = create('div', element => { element.append(title('Top')) })
  const bottom = create('div', element => { element.append(title('Bottom')) })
  element.append(top, bottom)
})

const left = create('div', element => {
  element.collapsible = true
  element.append(title('Left'))
})
const right = create('div', element => { element.append(inner) })

return create('antdwc-splitter', element => {
  element.styles = {
    root: { height: '300px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
    panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  }
  element.append(left, right)
})`

/** Nested splitters work because each child keeps its own light-DOM node and shadow; the outer splitter never clones it. */
export const groupSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'group',
  title: '布局组合',
  description: '外层水平分割，右侧面板嵌一个垂直 Splitter，内层固定 300px 与外壳等高。',
  code,
  render: () => {
    const outerStyles = splitterBox(300)
    const innerStyles = {
      root: {height: '300px'},
      panel: {display: 'flex', alignItems: 'center', justifyContent: 'center'},
    }
    const inner = create('antdwc-splitter', (element) => {
      element.orientation = 'vertical'
      element.styles = innerStyles
      element.append(
        splitterPanel('Top'),
        splitterPanel('Bottom'),
      )
    })
    const right = splitterPanelHost({}, inner)
    return create('antdwc-splitter', (element) => {
      element.styles = outerStyles
      element.append(
        splitterPanelHost({collapsible: true}, create('antdwc-typography-title', (title) => {
          title.level = 5
          title.type = 'secondary'
          title.append('Left')
        })),
        right,
      )
    })
  },
}
