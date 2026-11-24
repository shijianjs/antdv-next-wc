import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const options = [
  { value: 'afc163', label: 'afc163' },
  { value: 'zombieJ', label: 'zombieJ' },
]

const withObject = create('antdwc-mentions', element => {
  element.style.width = '100%'
  element.placeholder = 'styles object'
  element.options = options
  element.styles = {
    root: { width: '100%', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,.08)' },
    textarea: { fontSize: '15px' },
    suffix: { color: '#1677ff' },
  }
})

const withFunction = create('antdwc-mentions', element => {
  element.style.width = '100%'
  element.placeholder = 'styles function'
  element.options = options
  element.styles = ({ props }) => ({
    root: {
      width: '100%',
      borderColor: props.status === 'error' ? '#ff4d4f' : '#91caff',
      background: '#f0f7ff',
    },
    textarea: { fontStyle: 'italic' },
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(withObject, withFunction)
})`

/** Styles as an object and as a function of the internal props. */
export const styleClassMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'style-class',
  title: '自定义样式',
  description:
    'styles 支持对象与函数两种形态；WC 版用 styles 注入 root / textarea / suffix，避免依赖跨 shadow 的站点 class。',
  code,
  render: () => {
    const options = [
      {value: 'afc163', label: 'afc163'},
      {value: 'zombieJ', label: 'zombieJ'},
    ]
    const withObject = create('antdwc-mentions', (element) => {
      element.style.width = '100%'
      element.placeholder = 'styles object'
      element.options = options
      element.styles = {
        root: {
          width: '100%',
          borderRadius: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,.08)',
        },
        textarea: {fontSize: '15px'},
        suffix: {color: '#1677ff'},
      }
    })
    const withFunction = create('antdwc-mentions', (element) => {
      element.style.width = '100%'
      element.placeholder = 'styles function'
      element.options = options
      element.styles = ({props}) => ({
        root: {
          width: '100%',
          borderColor: props.status === 'error' ? '#ff4d4f' : '#91caff',
          background: '#f0f7ff',
        },
        textarea: {fontStyle: 'italic'},
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(withObject, withFunction)
    })
  },
}
