import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const items = [
  {key: '1', label: 'Tab 1', content: 'Content of Tab Pane 1'},
  {key: '2', label: 'Tab 2', content: 'Content of Tab Pane 2'},
  {key: '3', label: 'Tab 3', content: 'Content of Tab Pane 3'},
]

const classes = {root: 'custom-tabs-root'}
const stylesObject = {
  root: {borderWidth: '2px', borderStyle: 'dashed', padding: '16px', marginBottom: '10px'},
  header: {backgroundColor: 'rgba(245,245,245,0.5)'},
  item: {fontWeight: 'bold', color: '#1890ff', padding: '6px 10px'},
  indicator: {backgroundColor: 'rgba(255,77,79,0.3)', height: '4px'},
  body: {backgroundColor: 'rgba(230,247,255,0.8)'},
  content: {padding: '16px'},
}
const stylesFn = info => info.props.type === 'card'
  ? {root: {backgroundColor: 'rgba(250,250,250,0.8)', borderColor: '#d9d9d9'}, header: {textAlign: 'start'}}
  : {}

const objectStyles = create('antdwc-tabs', element => {
  element.items = items
  element.classes = classes
  element.styles = stylesObject
})

const functionStyles = create('antdwc-tabs', element => {
  element.type = 'card'
  element.items = items
  element.classes = classes
  element.styles = stylesFn
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(objectStyles, functionStyles)
})`

/** Semantic classes and styles, object and function. */
export const styleClassTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'style-class',
  title: '样式与类名',
  description:
    '对象样式直接落在 root/header/item/indicator/body/content；函数样式根据 `type="card"` 换根背景和头对齐。`classes.root` 只留类名。',
  code,
  render: () => {
    const items = makeItems(3)
    const classes = {root: 'custom-tabs-root'}
    const stylesObject = {
      root: {borderWidth: '2px', borderStyle: 'dashed', padding: '16px', marginBottom: '10px'},
      header: {backgroundColor: 'rgba(245,245,245,0.5)'},
      item: {fontWeight: 'bold', color: '#1890ff', padding: '6px 10px'},
      indicator: {backgroundColor: 'rgba(255,77,79,0.3)', height: '4px'},
      body: {backgroundColor: 'rgba(230,247,255,0.8)'},
      content: {padding: '16px'},
    }
    const stylesFn = ((info: {props: {type?: string}}) => info.props.type === 'card'
      ? {root: {backgroundColor: 'rgba(250,250,250,0.8)', borderColor: '#d9d9d9'}, header: {textAlign: 'start'}}
      : {}) as never
    const objectStyles = create('antdwc-tabs', (element) => {
      element.items = items
      element.classes = classes as never
      element.styles = stylesObject as never
    })
    const functionStyles = create('antdwc-tabs', (element) => {
      element.type = 'card'
      element.items = items
      element.classes = classes as never
      element.styles = stylesFn
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(objectStyles, functionStyles)
    })
  },
}
