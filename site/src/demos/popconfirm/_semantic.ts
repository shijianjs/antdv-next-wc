import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const popconfirm = create('antdwc-popconfirm', element => {
  element.open = true
  element.title = 'title'
  element.description = 'description'
  element.classes = {
    container: 'demo-popconfirm-container',
    title: 'demo-popconfirm-title',
    content: 'demo-popconfirm-content',
    icon: 'demo-popconfirm-icon',
  }
  element.styles = {
    container: {backgroundColor: '#f6ffed', border: '1px solid #b7eb8f', padding: '12px', borderRadius: '8px'},
    title: {color: '#1677ff'},
    content: {color: '#595959'},
    icon: {color: '#fa8c16'},
  }
  element.append(create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Trigger')
  }))
})

return create('div', element => {
  element.className = 'popconfirm-open-stage'
  element.append(popconfirm)
})`

function render(): HTMLElement {
  const popconfirm = create('antdwc-popconfirm', (element) => {
    element.open = true
    element.title = 'title'
    element.description = 'description'
    element.classes = {
      container: 'demo-popconfirm-container',
      title: 'demo-popconfirm-title',
      content: 'demo-popconfirm-content',
      icon: 'demo-popconfirm-icon',
    }
    element.styles = {
      container: {backgroundColor: '#f6ffed', border: '1px solid #b7eb8f', padding: '12px', borderRadius: '8px'},
      title: {color: '#1677ff'},
      content: {color: '#595959'},
      icon: {color: '#fa8c16'},
    }
    element.append(triggerButton('Trigger'))
  })
  return create('div', (element) => {
    element.className = 'popconfirm-open-stage'
    element.append(popconfirm)
  })
}

export const semanticPopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: '_semantic',
  title: '语义化结构',
  description: 'container / title / content / icon 四段语义都配 class 与 styles；弹层直接打开，绿色边框与蓝色标题可肉眼核对。',
  code,
  render,
}
