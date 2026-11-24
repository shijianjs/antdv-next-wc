import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const stylesObject = {
  track: {backgroundImage: 'linear-gradient(180deg, #91caff, #1677ff)'},
  handle: {borderColor: '#1677ff', boxShadow: '0 2px 8px #1677ff'},
}

const stylesFn = info => info.props.orientation === 'vertical'
  ? {
      root: {height: '300px'},
      track: {backgroundImage: 'linear-gradient(180deg, #722cc0, #722ed1)'},
      handle: {borderColor: '#722ed1', boxShadow: '0 2px 8px #722ed1'},
    }
  : {}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-slider', slider => {
      slider.value = 30
      slider.className = 'slider-demo-custom'
      slider.styles = stylesObject
    }),
    create('antdwc-slider', slider => {
      slider.value = 30
      slider.orientation = 'vertical'
      slider.reverse = true
      slider.className = 'slider-demo-custom-vertical'
      slider.styles = stylesFn
    }),
  )
})`

/** Object styles and function styles keyed on orientation. */
export const styleClassSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'style-class',
  title: '自定义样式和类',
  description: 'styles 支持对象和函数；函数按 orientation 返回垂直滑块的尺寸与配色。',
  code,
  render: () => {
    const stylesObject = {
      track: { backgroundImage: 'linear-gradient(180deg, #91caff, #1677ff)' },
      handle: { borderColor: '#1677ff', boxShadow: '0 2px 8px #1677ff' },
    }
    const stylesFn = (info: { props: { orientation?: string } }) => info.props.orientation === 'vertical'
      ? {
          root: { height: '300px' },
          track: { backgroundImage: 'linear-gradient(180deg, #722cc0, #722ed1)' },
          handle: { borderColor: '#722ed1', boxShadow: '0 2px 8px #722ed1' },
        }
      : {}
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-slider', (slider) => {
          slider.value = 30
          slider.className = 'slider-demo-custom'
          slider.styles = stylesObject
        }),
        create('antdwc-slider', (slider) => {
          slider.value = 30
          slider.orientation = 'vertical'
          slider.reverse = true
          slider.className = 'slider-demo-custom-vertical'
          slider.styles = stylesFn as never
        }),
      )
    })
  },
}
