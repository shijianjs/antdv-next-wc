import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const classes = {
  container: 'demo-popconfirm-container',
}

const stylesObject = {
  container: {
    backgroundColor: '#eee',
    boxShadow: 'inset 5px 5px 3px #fff, inset -5px -5px 3px #ddd, 0 0 3px rgba(0,0,0,0.2)',
  },
  title: {color: '#262626'},
  content: {color: '#262626'},
}

const stylesFn = ({props}) => props.arrow === false
  ? {
      container: {backgroundColor: 'rgba(53, 71, 125, 0.8)', padding: '12px', borderRadius: '4px'},
      title: {color: '#fff'},
      content: {color: '#fff'},
    }
  : {}

const first = create('antdwc-popconfirm', element => {
  element.open = true
  element.arrow = false
  element.title = 'Object text'
  element.description = 'Object description'
  element.classes = classes
  element.styles = stylesObject
  element.append(create('antdwc-button', button => button.append('Object Style')))
})

const second = create('antdwc-popconfirm', element => {
  element.open = true
  element.arrow = false
  element.title = 'Function text'
  element.description = 'Function description'
  element.classes = classes
  element.styles = stylesFn
  element.okButtonProps = {styles: {root: {backgroundColor: 'rgba(53, 71, 125, 0.6)', color: '#fff'}}}
  element.cancelButtonProps = {styles: {root: {borderColor: 'rgba(53, 71, 125, 0.6)', backgroundColor: '#fff', color: 'rgba(53, 71, 125, 0.8)'}}}
  element.append(create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Function Style')
  }))
})

return create('div', element => {
  element.className = 'popconfirm-style-row'
  element.append(first, second)
})`

function render(): HTMLElement {
  const classes = {container: 'demo-popconfirm-container'}
  const stylesObject = {
    container: {
      backgroundColor: '#eee',
      boxShadow: 'inset 5px 5px 3px #fff, inset -5px -5px 3px #ddd, 0 0 3px rgba(0,0,0,0.2)',
    },
    title: {color: '#262626'},
    content: {color: '#262626'},
  }
  const stylesFn = (info: {props: {arrow?: boolean}}): Record<string, unknown> =>
    info.props.arrow === false
      ? {
          container: {backgroundColor: 'rgba(53, 71, 125, 0.8)', padding: '12px', borderRadius: '4px'},
          title: {color: '#fff'},
          content: {color: '#fff'},
        }
      : {}

  const first = create('antdwc-popconfirm', (element) => {
    element.open = true
    element.arrow = false
    element.title = 'Object text'
    element.description = 'Object description'
    element.classes = classes
    element.styles = stylesObject
    element.append(triggerButton('Object Style'))
  })

  const second = create('antdwc-popconfirm', (element) => {
    element.open = true
    element.arrow = false
    element.title = 'Function text'
    element.description = 'Function description'
    element.classes = classes
    element.styles = stylesFn
    element.okButtonProps = {styles: {root: {backgroundColor: 'rgba(53, 71, 125, 0.6)', color: '#fff'}}}
    element.cancelButtonProps = {
      styles: {
        root: {
          borderColor: 'rgba(53, 71, 125, 0.6)',
          backgroundColor: '#fff',
          color: 'rgba(53, 71, 125, 0.8)',
        },
      },
    }
    const trigger = triggerButton('Function Style')
    trigger.type = 'primary'
    element.append(trigger)
  })

  return create('div', (element) => {
    element.className = 'popconfirm-style-row'
    element.append(first, second)
  })
}

export const styleClassPopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '两个弹层都 `open=true` 便于对照；`classes` 只落 shadow，`styles.container/title/content` 才决定灰底与深蓝底的差异。',
  code,
  render,
}
