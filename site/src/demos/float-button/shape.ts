import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const make = (shape, end) => create('antdwc-float-button', element => {
  element.type = 'primary'
  element.shape = shape
  element.styles = {root: {position: 'absolute', insetInlineEnd: end + 'px', insetBlockEnd: '24px'}}
  element.append(slot('icon', '☎'))
})
const stage = create('div', element => {
  element.className = 'float-button-stage'
  element.append(make('circle', 94), make('square', 24))
})
return stage`

export const shapeFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'shape',
  title: '形状',
  description: 'circle 与 square 两种形状；图标用文本占位，不依赖图标组件。',
  code,
  render: () => {
    const make = (shape: 'circle' | 'square', end: number): HTMLElement =>
      create('antdwc-float-button', (element) => {
        element.type = 'primary'
        element.shape = shape
        element.styles = {root: at(end, 24)}
        element.append(slot('icon', '☎'))
      })
    return stage([make('circle', 94), make('square', 24)])
  },
}
