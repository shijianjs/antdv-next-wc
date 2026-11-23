import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {alert, box, flex, row, spin} from './shared'
import './spin-demo.css'

const code = `const box = () => {
  const element = document.createElement('div')
  element.className = 'spin-box'
  return element
}

const spin = (size, child) => {
  const element = create('antdwc-spin', node => {
    node.description = 'Loading'
    if (size) node.size = size
    node.append(child)
  })
  return element
}

const first = create('antdwc-flex', element => {
  element.gap = 'medium'
  element.wrap = true
  element.align = 'center'
  element.className = 'spin-row'
})
first.append(spin('small', box()), spin(undefined, box()), spin('large', box()))

const second = create('antdwc-spin', element => {
  element.description = 'Loading...'
  element.append(create('antdwc-alert', child => {
    child.title = 'Alert message title'
    child.description = 'Further details about the context of this alert.'
    child.type = 'info'
  }))
})

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.className = 'spin-stack'
})
stack.append(first, second)
return stack`

function render(): HTMLElement {
  return flex([
    row([
      spin({description: 'Loading', size: 'small'}, [box()]),
      spin({description: 'Loading'}, [box()]),
      spin({description: 'Loading', size: 'large'}, [box()]),
    ]),
    spin({description: 'Loading...'}, [alert()]),
  ], {vertical: true, gap: 'medium'}, 'spin-stack')
}

export const tipSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'tip',
  title: '自定义描述',
  description: '`description` 渲染在指示符下方；三种尺寸配灰色方块，最后一个在 Alert 上方显示 Loading...。',
  code,
  render,
}
