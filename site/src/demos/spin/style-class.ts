import type {DemoDefinition} from '../../docs/demo/types'
import {row, spin} from './shared'
import './spin-demo.css'

const code = `const objectStyles = {indicator: {color: '#00d4ff'}}

const stylesFn = info => info?.props?.size === 'small'
  ? {indicator: {color: '#722ed1'}}
  : {}

const classes = {root: 'demo-spin-root'}

const objectSpin = create('antdwc-spin', element => {
  element.spinning = true
  element.percent = 0
  element.classes = classes
  element.styles = objectStyles
})

const functionSpin = create('antdwc-spin', element => {
  element.spinning = true
  element.percent = 0
  element.size = 'small'
  element.classes = classes
  element.styles = stylesFn
})

const row = create('antdwc-flex', element => {
  element.align = 'center'
  element.gap = 'medium'
  element.wrap = true
  element.className = 'spin-row'
})
row.append(objectSpin, functionSpin)
return row`

function render(): HTMLElement {
  const objectSpin = spin({
    spinning: true,
    percent: 0,
    classes: {root: 'demo-spin-root'},
    styles: {indicator: {color: '#00d4ff'}},
  })
  const functionSpin = spin({
    spinning: true,
    percent: 0,
    size: 'small',
    classes: {root: 'demo-spin-root'},
    styles: info => info?.props?.size === 'small' ? {indicator: {color: '#722ed1'}} : {},
  })
  return row([objectSpin, functionSpin])
}

export const styleClassSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'style-class',
  title: '语义样式',
  description: '`styles` 同时支持对象与函数：对象把指示符染蓝，函数按 `size=small` 返回紫色；`classes` 名落在 shadow 内。',
  code,
  render,
}
