import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `const classes = { container: 'demo-tooltip-container' }
const stylesObject = {
  container: {
    border: '1px dashed #d9d9d9',
    borderRadius: '12px',
    boxShadow: 'inset 0 0 8px #ccc',
    padding: '8px',
  },
}
const stylesFn = info => info && info.props && info.props.arrow === false
  ? { container: { backgroundColor: 'rgba(53, 71, 125, 0.8)', padding: '12px', color: '#fff' } }
  : {}
const make = (text, style, trigger) => create('antdwc-tooltip', element => {
  element.open = true
  element.arrow = false
  element.title = text
  element.classes = classes
  element.styles = style
  element.append(trigger)
})
const stage = create('div', element => { element.className = 'tooltip-style-stage' })
stage.append(
  make('Object text', stylesObject, create('antdwc-button', element => { element.append('Object Style') })),
  make('Function text', stylesFn, create('antdwc-button', element => { element.type = 'primary'; element.append('Function Style') })),
)
return stage`

export const styleClassTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'style-class',
  title: '自定义样式',
  description: '两个常开气泡分别用对象 styles 与函数 styles；classes.container 落在 shadow 内，边框和底色由 styles 提供。',
  code,
  render: () => {
    const classes = {container: 'demo-tooltip-container'}
    const stylesObject = {
      container: {
        border: '1px dashed #d9d9d9',
        borderRadius: '12px',
        boxShadow: 'inset 0 0 8px #ccc',
        padding: '8px',
      },
    }
    const stylesFn = (info?: {props?: {arrow?: boolean}}) =>
      info?.props?.arrow === false
        ? {container: {backgroundColor: 'rgba(53, 71, 125, 0.8)', padding: '12px', color: '#fff'}}
        : {}
    const make = (text: string, style: object, trigger: Node) => create('antdwc-tooltip', (element) => {
      element.open = true
      element.arrow = false
      element.title = text
      element.classes = classes
      element.styles = style
      element.append(trigger)
    })
    const stage = create('div', (element) => { element.className = 'tooltip-style-stage' })
    stage.append(
      make('Object text', stylesObject, create('antdwc-button', (element) => { element.append('Object Style') })),
      make('Function text', stylesFn, create('antdwc-button', (element) => {
        element.type = 'primary'
        element.append('Function Style')
      })),
    )
    return stage
  },
}
