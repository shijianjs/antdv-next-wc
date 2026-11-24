import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const classes = {root: 'float-button-semantic-root', icon: 'float-button-semantic-icon', content: 'float-button-semantic-content'}
const styles = {
  root: {background: '#e6f4ff', border: '1px dashed #91caff', borderRadius: '10px', zIndex: 5},
  icon: {background: '#bae0ff', borderRadius: '50%'},
  content: {color: '#0958d9'},
}
const button = create('antdwc-float-button', element => {
  element.type = 'primary'
  element.shape = 'square'
  element.content = 'HELP'
  element.classes = classes
  element.styles = styles
  element.append(slot('icon', '?'))
  element.styles = {...styles, root: {...styles.root, position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'}}
})
const stage = create('div', element => { element.className = 'float-button-stage'; element.append(button) })
return stage`

export const semanticFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / icon / content 三段语义都带 class 与 styles；气泡固定到舞台右下角。',
  code,
  render: () => {
    const classes = {
      root: 'float-button-semantic-root',
      icon: 'float-button-semantic-icon',
      content: 'float-button-semantic-content',
    }
    const styles = {
      root: {background: '#e6f4ff', border: '1px dashed #91caff', borderRadius: '10px'},
      icon: {background: '#bae0ff', borderRadius: '50%'},
      content: {color: '#0958d9'},
    }
    const button = create('antdwc-float-button', (element) => {
      element.type = 'primary'
      element.shape = 'square'
      element.content = 'HELP'
      element.classes = classes
      element.styles = {...styles, root: {...styles.root, ...at(24, 24)}}
      element.append(slot('icon', '?'))
    })
    return stage([button])
  },
}
