import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {tag} from './shared'
import './tag-demo.css'

const tagStyles = {
  root: {backgroundColor: '#e6f4ff', borderColor: '#91caff'},
  icon: {color: '#1677ff'},
  content: {color: '#0958d9', fontWeight: 500},
  close: {color: '#fa541c'},
}

const code = `const styles = {
  root: {backgroundColor: '#e6f4ff', borderColor: '#91caff'},
  icon: {color: '#1677ff'},
  content: {color: '#0958d9', fontWeight: 500},
  close: {color: '#fa541c'},
}

const tag = create('antdwc-tag')
tag.closable = true
tag.styles = styles
tag.append(slot('icon', '\\u266A'))
tag.append('Ant Design')

const legend = create('ul', node => {
  node.className = 'tag-demo-legend'
})
const parts = [
  ['root', 'tag-semantic-root'],
  ['icon', 'tag-semantic-icon'],
  ['content', 'tag-semantic-content'],
  ['close', 'tag-semantic-close'],
]
for (const [name, className] of parts) {
  const item = create('li')
  const swatch = create('span', node => {
    node.className = className
  })
  item.append(swatch, name)
  legend.append(item)
}

const output = create('div')
output.append(tag, legend)
return output`

export const semanticTagDemo: DemoDefinition = {
  component: 'tag',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / icon / content / close 四部分用 styles 上色；classes 不参与，因为类名落在 shadow 内部。',
  code,
  render: () => {
    const element = tag('Ant Design', {closable: true, icon: '♫'})
    element.styles = tagStyles

    const legend = create('ul', node => {
      node.className = 'tag-demo-legend'
    })
    const parts: Array<[string, string]> = [
      ['root', 'tag-semantic-root'],
      ['icon', 'tag-semantic-icon'],
      ['content', 'tag-semantic-content'],
      ['close', 'tag-semantic-close'],
    ]
    for (const [name, className] of parts) {
      const item = create('li')
      const swatch = create('span', node => {
        node.className = className
      })
      item.append(swatch, name)
      legend.append(item)
    }

    const output = create('div')
    output.append(element, legend)
    return output
  },
}
