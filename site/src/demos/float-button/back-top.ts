import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './float-button-demo.css'

const code = `const shell = create('div', element => { element.className = 'float-button-scroll-shell' })
const scroll = create('div', element => { element.className = 'float-button-scroll' })
const hint = create('div', element => { element.className = 'float-button-scroll-hint'; element.append('Scroll to bottom') })
const body = create('div', element => {
  element.className = 'float-button-scroll-body'
  for (let index = 0; index < 7; index += 1) element.append(create('div', row => { row.append('Scroll to bottom') }))
})
scroll.append(hint, body)
const backTop = create('antdwc-float-button-back-top', element => {
  element.visibilityHeight = 0
  element.target = () => scroll
  element.styles = {root: {position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'}}
})
shell.append(scroll, backTop)
return shell`

export const backTopFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'back-top',
  title: '回到顶部',
  description: '滚动舞台到底部出现 BackTop；target 指向舞台，只回滚舞台而不是整页。',
  code,
  render: () => {
    const scroll = create('div', (element) => { element.className = 'float-button-scroll' })
    const hint = create('div', (element) => { element.className = 'float-button-scroll-hint'; element.append('Scroll to bottom') })
    const body = create('div', (element) => {
      element.className = 'float-button-scroll-body'
      for (let index = 0; index < 7; index += 1) element.append(create('div', (row) => { row.append('Scroll to bottom') }))
    })
    scroll.append(hint, body)
    const backTop = create('antdwc-float-button-back-top', (element) => {
      element.visibilityHeight = 0
      element.target = () => scroll
      element.styles = {root: {position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'}}
    })
    const shell = create('div', (element) => {
      element.className = 'float-button-scroll-shell'
      element.append(scroll, backTop)
    })
    return shell
  },
}
