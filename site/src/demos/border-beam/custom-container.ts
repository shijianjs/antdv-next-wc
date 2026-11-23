import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import './border-beam-demo.css'

const code = `const panel = create('div', element => {
  element.className = 'border-panel'
  element.append(create('div', content => {
    content.className = 'border-panel-content'
    content.append('Review task status, deployment health, and recent automation activity in one custom container.')
  }))
})

return create('antdwc-border-beam', beam => beam.append(panel))`

function render(): HTMLElement {
  const panel = create('div', (element) => {
    element.className = 'border-panel'
    element.append(
      create('div', (content) => {
        content.className = 'border-panel-content'
        content.append('Review task status, deployment health, and recent automation activity in one custom container.')
      }),
    )
  })
  return create('antdwc-border-beam', (beam) => beam.append(panel))
}

export const customContainerBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'custom-container',
  title: '自定义容器',
  description: '自定义 `div` 只负责尺寸、底色与圆角；定位上下文由 `antdwc-border-beam` 宿主自己提供（包装层 CSS），流光才能贴住这个普通容器。',
  code,
  render,
}
