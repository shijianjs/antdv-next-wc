import type {DemoDefinition} from '../../docs/demo/types'
import {text} from './shared'
import './typography-demo.css'

const code = `return create('antdwc-typography-text', element => {
  element.shimmer = true
  element.append('Thinking...')
})`

function render(): HTMLElement {
  return text('Thinking...', {shimmer: true})
}

export const shimmerTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'shimmer',
  title: '闪烁文本',
  description: '`shimmer` 开启文字的呼吸/闪烁动画，用于“正在思考 / 加载”；Text、Title、Paragraph、Link 共用同一 prop。',
  code,
  render,
}
