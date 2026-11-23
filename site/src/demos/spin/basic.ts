import type {DemoDefinition} from '../../docs/demo/types'
import {spin} from './shared'
import './spin-demo.css'

const code = `return create('antdwc-spin')`

function render(): HTMLElement {
  return spin()
}

export const basicSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'basic',
  title: '基本用法',
  description: '一个简单的 loading 状态；宿主是 block，独立 Spin 不带内容时只渲染指示符。',
  code,
  render,
}
