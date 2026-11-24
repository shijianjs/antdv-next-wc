import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { splitterPanel } from './shared'

const code = `const panel = label => {
  const title = create('antdwc-typography-title', element => {
    element.level = 5
    element.type = 'secondary'
    element.append(label)
  })
  return create('div', element => { element.append(title) })
}

return create('antdwc-splitter', element => {
  element.classes = {
    root: 'splitter-semantic-root',
    panel: 'splitter-semantic-panel',
    dragger: 'splitter-semantic-dragger',
  }
  element.styles = {
    root: {
      height: '200px',
      border: '1px solid #91caff',
      borderRadius: '10px',
      background: '#e6f4ff',
      padding: '4px',
    },
    panel: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#fff',
      borderRadius: '6px',
    },
    dragger: { backgroundColor: '#1677ff' },
  }
  element.append(panel('First'), panel('Second'))
})`

/** root / panel / dragger all carry both a class and a visible style. */
export const semanticSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / panel / dragger 三段语义，蓝色外框、白面板与蓝色拖拽条都由 styles 提供。',
  code,
  render: () => {
    const styles = {
      root: {
        height: '200px',
        border: '1px solid #91caff',
        borderRadius: '10px',
        background: '#e6f4ff',
        padding: '4px',
      },
      panel: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fff',
        borderRadius: '6px',
      },
      dragger: {backgroundColor: '#1677ff'},
    }
    return create('antdwc-splitter', (element) => {
      element.classes = {
        root: 'splitter-semantic-root',
        panel: 'splitter-semantic-panel',
        dragger: 'splitter-semantic-dragger',
      }
      element.styles = styles
      element.append(splitterPanel('First'), splitterPanel('Second'))
    })
  },
}
