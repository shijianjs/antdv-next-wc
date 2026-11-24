import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './float-button-demo.css'

const code = `const shell = create('div', element => { element.className = 'float-button-scroll-shell' })
const scroll = create('div', element => { element.className = 'float-button-scroll' })
const body = create('div', element => {
  element.className = 'float-button-scroll-body'
  for (let index = 0; index < 8; index += 1) element.append(create('div', row => { row.append('Scroll to bottom') }))
})
scroll.append(body)
const make = (end, shape) => create('antdwc-float-button-back-top', element => {
  element.showProgress = true
  element.visibilityHeight = 0
  element.shape = shape
  element.target = () => scroll
  element.styles = {root: {position: 'absolute', insetInlineEnd: end + 'px', insetBlockEnd: '24px'}}
})
shell.append(scroll, make(24, 'circle'), make(88, 'square'))
return shell`

export const progressRingFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'progress-ring',
  title: '滚动进度',
  description: 'showProgress 在按钮边缘画滚动进度；两个按钮都用舞台自身的 scrollTop。',
  code,
  render: () => {
    const scroll = create('div', (element) => { element.className = 'float-button-scroll' })
    const body = create('div', (element) => {
      element.className = 'float-button-scroll-body'
      for (let index = 0; index < 8; index += 1) element.append(create('div', (row) => { row.append('Scroll to bottom') }))
    })
    scroll.append(body)
    const make = (end: number, shape: 'circle' | 'square'): HTMLElement =>
      create('antdwc-float-button-back-top', (element) => {
        element.showProgress = true
        element.visibilityHeight = 0
        element.shape = shape
        element.target = () => scroll
        element.styles = {root: {position: 'absolute', insetInlineEnd: `${end}px`, insetBlockEnd: '24px'}}
      })
    const shell = create('div', (element) => {
      element.className = 'float-button-scroll-shell'
      element.append(scroll, make(24, 'circle'), make(88, 'square'))
    })
    return shell
  },
}
