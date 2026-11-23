import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './popover-demo.css'

const code = `const make = (type, styles) => {
  const trigger = create('antdwc-button', button => {
    if (type === 'primary') button.type = 'primary'
    button.append(type === 'primary' ? 'Function Style' : 'Object Style')
  })
  const element = create('antdwc-popover', node => {
    node.open = true
    node.arrow = false
    node.styles = styles
  })
  element.append(slot('content', type === 'primary' ? 'Function text' : 'Object text'), trigger)
  return element
}

return create('div', node => {
  node.className = 'popover-demo-row'
  node.append(
    make('default', {
      container: { backgroundColor: '#eee', boxShadow: 'inset 5px 5px 3px #fff, inset -5px -5px 3px #ddd, 0 0 3px rgba(0,0,0,0.2)' },
      content: { color: '#262626' },
    }),
    make('primary', info => info.props.arrow === false ? {
      container: { backgroundColor: 'rgba(53, 71, 125, 0.8)', padding: '12px', borderRadius: '4px' },
      content: { color: '#fff' },
    } : {}),
  )
})`

export const styleClassPopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: 'style-class',
  title: '样式与类名',
  description: '一个固定 styles，一个按 arrow=false 的函数 styles；classes 不参与。',
  code,
  render: () => {
    const make = (type: 'default' | 'primary', styles: unknown): HTMLElement => {
      const trigger = create('antdwc-button', (button) => {
        if (type === 'primary') button.type = 'primary'
        button.append(type === 'primary' ? 'Function Style' : 'Object Style')
      })
      const element = create('antdwc-popover', (node) => {
        node.open = true
        node.arrow = false
        node.styles = styles as typeof node.styles
      })
      element.append(slot('content', type === 'primary' ? 'Function text' : 'Object text'), trigger)
      return element
    }
    return create('div', (node) => {
      node.className = 'popover-demo-row'
      node.append(
        make('default', {
          container: {
            backgroundColor: '#eee',
            boxShadow: 'inset 5px 5px 3px #fff, inset -5px -5px 3px #ddd, 0 0 3px rgba(0,0,0,0.2)',
          },
          content: { color: '#262626' },
        }),
        make('primary', (info: { props: { arrow?: boolean } }) => info.props.arrow === false ? {
          container: {
            backgroundColor: 'rgba(53, 71, 125, 0.8)',
            padding: '12px',
            borderRadius: '4px',
          },
          content: { color: '#fff' },
        } : {}),
      )
    })
  },
}
