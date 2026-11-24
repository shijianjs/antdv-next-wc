import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './steps-demo.css'

const code = `const items = [
  { title: 'Step 1', subTitle: '00:01', content: 'This is a content.' },
  { title: 'Step 2', subTitle: '00:02', content: 'This is a content.' },
  { title: 'Step 3', subTitle: '00:03', content: 'This is a content.' },
]
const classes = {
  root: 'steps-semantic-root',
  item: 'steps-semantic-item',
  itemWrapper: 'steps-semantic-wrapper',
  itemIcon: 'steps-semantic-icon',
  itemHeader: 'steps-semantic-header',
  itemTitle: 'steps-semantic-title',
  itemSubtitle: 'steps-semantic-subtitle',
  itemSection: 'steps-semantic-section',
  itemContent: 'steps-semantic-content',
  itemRail: 'steps-semantic-rail',
}
const styles = {
  root: { background: '#f6ffed', border: '1px solid #b7eb8f', borderRadius: '6px', padding: '8px' },
  item: { background: '#fff', border: '1px dashed #91caff' },
  itemWrapper: { padding: '4px' },
  itemIcon: { background: '#e6f4ff', borderColor: '#1677ff', borderRadius: '8px' },
  itemHeader: { background: '#fffbe6' },
  itemTitle: { color: '#d46b08' },
  itemSubtitle: { color: '#d4380d' },
  itemSection: { background: '#f9f0ff' },
  itemContent: { color: '#531dab', fontStyle: 'italic' },
  itemRail: { background: '#ffd8bf' },
}
const stack = create('div', element => { element.className = 'steps-stack' })
stack.append(
  create('antdwc-steps', element => {
    element.current = 1
    element.titlePlacement = 'vertical'
    element.items = items
    element.classes = classes
    element.styles = styles
  }),
  create('antdwc-steps', element => {
    element.type = 'panel'
    element.size = 'small'
    element.current = 1
    element.titlePlacement = 'horizontal'
    element.items = items
    element.classes = classes
    element.styles = styles
  }),
)
return stack`

export const semanticStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / item / itemWrapper / itemIcon / itemHeader / itemTitle / itemSubtitle / itemSection / itemContent / itemRail 十段语义都用 class + styles 标出。',
  code,
  render: () => {
    const items = [
      {title: 'Step 1', subTitle: '00:01', content: 'This is a content.'},
      {title: 'Step 2', subTitle: '00:02', content: 'This is a content.'},
      {title: 'Step 3', subTitle: '00:03', content: 'This is a content.'},
    ]
    const classes = {
      root: 'steps-semantic-root',
      item: 'steps-semantic-item',
      itemWrapper: 'steps-semantic-wrapper',
      itemIcon: 'steps-semantic-icon',
      itemHeader: 'steps-semantic-header',
      itemTitle: 'steps-semantic-title',
      itemSubtitle: 'steps-semantic-subtitle',
      itemSection: 'steps-semantic-section',
      itemContent: 'steps-semantic-content',
      itemRail: 'steps-semantic-rail',
    }
    const styles = {
      root: {background: '#f6ffed', border: '1px solid #b7eb8f', borderRadius: '6px', padding: '8px'},
      item: {background: '#fff', border: '1px dashed #91caff'},
      itemWrapper: {padding: '4px'},
      itemIcon: {background: '#e6f4ff', borderColor: '#1677ff', borderRadius: '8px'},
      itemHeader: {background: '#fffbe6'},
      itemTitle: {color: '#d46b08'},
      itemSubtitle: {color: '#d4380d'},
      itemSection: {background: '#f9f0ff'},
      itemContent: {color: '#531dab', fontStyle: 'italic'},
      itemRail: {background: '#ffd8bf'},
    }
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    stack.append(create('antdwc-steps', (element) => {
      element.current = 1
      element.titlePlacement = 'vertical'
      element.items = items
      element.classes = classes
      element.styles = styles
    }), create('antdwc-steps', (element) => {
      element.type = 'panel'
      element.size = 'small'
      element.current = 1
      element.titlePlacement = 'horizontal'
      element.items = items
      element.classes = classes
      element.styles = styles
    }))
    return stack
  },
}
