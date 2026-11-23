import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import './result-demo.css'

const code = `const action = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('extra')
})

const body = create('div', element => {
  element.className = 'result-semantic-body'
  element.append('The Content of Result')
})

return create('antdwc-result', element => {
  element.title = 'title'
  element.subTitle = 'subTitle'
  element.classes = {
    root: 'demo-result-root',
    icon: 'demo-result-icon',
    title: 'demo-result-title',
    subTitle: 'demo-result-subtitle',
    extra: 'demo-result-extra',
    body: 'demo-result-body',
  }
  element.styles = {
    root: {padding: '16px', border: '1px dashed #d9d9d9', borderRadius: '8px'},
    icon: {opacity: 0.7},
    title: {color: '#1677ff'},
    subTitle: {color: '#8c8c8c'},
    extra: {backgroundColor: '#f0f7ff', padding: '8px'},
    body: {backgroundColor: '#fafafa', padding: '12px'},
  }
  element.append(slot('extra', action), body)
})`

function render(): HTMLElement {
  const action = create('antdwc-button', (element) => {
    element.type = 'primary'
    element.append('extra')
  })

  const body = create('div', (element) => {
    element.className = 'result-semantic-body'
    element.append('The Content of Result')
  })

  return create('antdwc-result', (element) => {
    element.title = 'title'
    element.subTitle = 'subTitle'
    element.classes = {
      root: 'demo-result-root',
      icon: 'demo-result-icon',
      title: 'demo-result-title',
      subTitle: 'demo-result-subtitle',
      extra: 'demo-result-extra',
      body: 'demo-result-body',
    }
    element.styles = {
      root: {padding: '16px', border: '1px dashed #d9d9d9', borderRadius: '8px'},
      icon: {opacity: 0.7},
      title: {color: '#1677ff'},
      subTitle: {color: '#8c8c8c'},
      extra: {backgroundColor: '#f0f7ff', padding: '8px'},
      body: {backgroundColor: '#fafafa', padding: '12px'},
    }
    element.append(slot('extra', action), body)
  })
}

export const semanticResultDemo: DemoDefinition = {
  component: 'result',
  slug: '_semantic',
  title: '语义化结构',
  description: 'root / icon / title / subTitle / extra / body 六段语义同时给 class 与 styles；正文文字居中。',
  code,
  render,
}
