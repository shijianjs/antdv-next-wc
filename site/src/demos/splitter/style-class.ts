import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { splitterBox, splitterPanel } from './shared'

const code = `const panel = label => {
  const title = create('antdwc-typography-title', element => {
    element.level = 5
    element.type = 'secondary'
    element.append(label)
  })
  return create('div', element => { element.append(title) })
}

const center = { display: 'flex', alignItems: 'center', justifyContent: 'center' }

const objectStyles = {
  root: { height: '200px', backgroundColor: '#fffbe6' },
  dragger: { backgroundColor: 'rgba(194,223,252,0.4)' },
  panel: center,
}

const functionStyles = info => info.props.orientation === 'horizontal'
  ? {
      root: { height: '200px', borderWidth: '2px', borderStyle: 'dashed', marginBottom: '10px' },
      panel: center,
    }
  : { root: { height: '200px' }, panel: center }

const first = create('antdwc-splitter', element => {
  element.styles = objectStyles
  element.append(panel('First'), panel('Second'))
})
const second = create('antdwc-splitter', element => {
  element.styles = functionStyles
  element.append(panel('First'), panel('Second'))
})

return create('div', element => {
  element.className = 'splitter-stack'
  element.append(first, second)
})`

/** Object styles and a function keyed on `props.orientation`; the dashed border marks the second box. */
export const styleClassSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'style-class',
  title: '自定义语义样式',
  description: '对象 styles 改 root 底色与 dragger 色，函数 styles 按 orientation 给水平框加虚线边框。',
  code,
  render: () => {
    const center = {display: 'flex', alignItems: 'center', justifyContent: 'center'}
    const base = splitterBox(200)
    const objectStyles = {
      root: {...base.root, backgroundColor: '#fffbe6'},
      dragger: {backgroundColor: 'rgba(194,223,252,0.4)'},
      panel: center,
    }
    const first = create('antdwc-splitter', (element) => {
      element.styles = objectStyles
      element.append(splitterPanel('First'), splitterPanel('Second'))
    })
    const second = create('antdwc-splitter', (element) => {
      element.styles = (info) => info.props.orientation === 'horizontal'
        ? {
            root: {...base.root, borderWidth: '2px', borderStyle: 'dashed', marginBottom: '10px'},
            panel: center,
          }
        : {root: base.root, panel: center}
      element.append(splitterPanel('First'), splitterPanel('Second'))
    })
    return create('div', (element) => {
      element.className = 'splitter-stack'
      element.append(first, second)
    })
  },
}
