import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './pagination-demo.css'

const code = `const make = (simple, disabled) => create('antdwc-pagination', element => {
  element.simple = simple
  element.defaultCurrent = 2
  element.total = 50
  element.disabled = disabled
})
const stack = create('div', element => {
  element.className = 'pagination-stack'
  element.append(make(true, false), make({readOnly: true}, false), make(true, true))
})
return stack`

export const simplePaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'simple',
  title: '简单模式',
  description: 'simple=true、simple={readOnly:true} 与 disabled 三种简单翻页。',
  code,
  render: () => {
    const make = (simple: boolean | {readOnly: boolean}, disabled: boolean): HTMLElement =>
      create('antdwc-pagination', (element) => {
        element.simple = simple
        element.defaultCurrent = 2
        element.total = 50
        element.disabled = disabled
      })
    return stack([make(true, false), make({readOnly: true}, false), make(true, true)])
  },
}
