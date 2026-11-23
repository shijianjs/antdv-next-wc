import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import './result-demo.css'

const code = `const action = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('Action')
})

const classesObject = {
  root: 'demo-result-root',
  title: 'demo-result-title',
  subTitle: 'demo-result-subtitle',
  icon: 'demo-result-icon',
  extra: 'demo-result-extra',
  body: 'demo-result-body',
}

const classesFn = ({props}) => ({
  root: props.status === 'success' ? 'demo-result-root--success' : 'demo-result-root--default',
})

const stylesObject = {
  root: {borderWidth: '2px', borderStyle: 'dashed', padding: '16px'},
  title: {fontStyle: 'italic', color: '#1890ff'},
  subTitle: {fontWeight: 'bold'},
  icon: {opacity: 0.8},
  extra: {backgroundColor: '#f0f0f0', padding: '8px'},
  body: {backgroundColor: '#fafafa', padding: '12px'},
}

const stylesFn = ({props}) => props.status === 'error'
  ? {root: {backgroundColor: '#fff2f0', borderColor: '#ff4d4f'}, title: {color: '#ff4d4f'}}
  : {root: {backgroundColor: '#f6ffed', borderColor: '#52c41a'}, title: {color: '#52c41a'}}

const first = create('antdwc-result', element => {
  element.status = 'info'
  element.title = 'classes Object'
  element.subTitle = 'This is a subtitle'
  element.classes = classesObject
  element.styles = stylesObject
  element.append(slot('extra', action), 'Content area')
})

const second = create('antdwc-result', element => {
  element.status = 'success'
  element.title = 'classes Function'
  element.subTitle = 'Dynamic class names'
  element.classes = classesFn
  element.styles = stylesFn
  element.append(slot('extra', action))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(first, second)
})`

function render(): HTMLElement {
  const classesObject = {
    root: 'demo-result-root',
    title: 'demo-result-title',
    subTitle: 'demo-result-subtitle',
    icon: 'demo-result-icon',
    extra: 'demo-result-extra',
    body: 'demo-result-body',
  }

  const classesFn = (context: {props: {status?: string}}): {root: string} => ({
    root: context.props.status === 'success' ? 'demo-result-root--success' : 'demo-result-root--default',
  })

  const stylesObject = {
    root: {borderWidth: '2px', borderStyle: 'dashed', padding: '16px'},
    title: {fontStyle: 'italic', color: '#1890ff'},
    subTitle: {fontWeight: 'bold'},
    icon: {opacity: 0.8},
    extra: {backgroundColor: '#f0f0f0', padding: '8px'},
    body: {backgroundColor: '#fafafa', padding: '12px'},
  }

  const stylesFn = (context: {props: {status?: string}}): Record<string, unknown> =>
    context.props.status === 'error'
      ? {root: {backgroundColor: '#fff2f0', borderColor: '#ff4d4f'}, title: {color: '#ff4d4f'}}
      : {root: {backgroundColor: '#f6ffed', borderColor: '#52c41a'}, title: {color: '#52c41a'}}

  const action = (): HTMLElement =>
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Action')
    })

  const first = create('antdwc-result', (element) => {
    element.status = 'info'
    element.title = 'classes Object'
    element.subTitle = 'This is a subtitle'
    element.classes = classesObject
    element.styles = stylesObject
    element.append(slot('extra', action()), 'Content area')
  })

  const second = create('antdwc-result', (element) => {
    element.status = 'success'
    element.title = 'classes Function'
    element.subTitle = 'Dynamic class names'
    element.classes = classesFn
    element.styles = stylesFn
    element.append(slot('extra', action()))
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'medium'
    element.append(first, second)
  })
}

export const styleClassResultDemo: DemoDefinition = {
  component: 'result',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '`classes` 同时演示对象与函数，`styles` 也演示对象与按 status 计算的函数；class 落在 shadow，边框/底色由 styles 呈现。',
  code,
  render,
}
