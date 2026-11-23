import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {row, spin} from './shared'
import './spin-demo.css'

const code = `const indicator = (className = '') => create('span', element => {
  element.className = className ? 'spin-custom-indicator ' + className : 'spin-custom-indicator'
  element.append('⟳')
})

const spin = (size, className) => {
  const element = create('antdwc-spin')
  if (size) element.size = size
  element.append(slot('indicator', indicator(className)))
  return element
}

const row = create('antdwc-flex', element => {
  element.gap = 'medium'
  element.align = 'center'
  element.wrap = true
  element.className = 'spin-row'
})
row.append(spin('small'), spin(), spin('large'), spin(undefined, 'spin-large'))
return row`

function render(): HTMLElement {
  const indicator = (className = '') => create('span', element => {
    element.className = className ? `spin-custom-indicator ${className}` : 'spin-custom-indicator'
    element.append('⟳')
  })

  const item = (size?: 'small' | 'large', className?: string) => {
    const element = spin({size})
    element.append(slot('indicator', indicator(className)))
    return element
  }

  return row([
    item('small'),
    item(),
    item('large'),
    item(undefined, 'spin-large'),
  ])
}

export const customIndicatorSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'custom-indicator',
  title: '自定义指示符',
  description: '`indicator` 命名插槽放自定义字符并加 CSS 旋转；图标包未包装，demo 用字符 + `@keyframes` 代替 LoadingOutlined。',
  code,
  render,
}
