import type {DemoDefinition} from '../../docs/demo/types'
import {row, spin} from './shared'
import './spin-demo.css'

const code = `const row = create('antdwc-flex', element => {
  element.align = 'center'
  element.gap = 'medium'
  element.wrap = true
  element.className = 'spin-row'
})
row.append(
  create('antdwc-spin', child => { child.size = 'small' }),
  create('antdwc-spin'),
  create('antdwc-spin', child => { child.size = 'large' }),
)
return row`

function render(): HTMLElement {
  return row([
    spin({size: 'small'}),
    spin(),
    spin({size: 'large'}),
  ])
}

export const sizeSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'size',
  title: '尺寸',
  description: '`small` 用于文本级、默认用于卡片级、`large` 用于页面级；三个独立 Spin 并排对照。',
  code,
  render,
}
