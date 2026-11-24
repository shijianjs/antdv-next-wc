import type {DemoDefinition} from '../../docs/demo/types'
import {listy, users} from './shared'
import './listy-demo.css'

const semanticCode = `const users = [
  { id: 0, name: 'Olivia', team: 'Design' },
  { id: 1, name: 'Liam', team: 'Design' },
  { id: 2, name: 'Emma', team: 'Engineering' },
]

const list = create('antdwc-listy', element => {
  element.items = users
  element.height = 260
  element.rowKey = user => user.id
  element.sticky = true
  element.group = { key: user => user.team, title: team => team }
  element.itemRender = user => user.name
  element.classes = {
    root: 'listy-semantic-root',
    item: 'listy-semantic-item',
    groupHeader: 'listy-semantic-group',
  }
  element.styles = {
    root: { border: '2px solid #1677ff', borderRadius: '8px' },
    item: { background: '#f6ffed' },
    groupHeader: { background: '#e6f4ff', color: '#1677ff' },
  }
})

return list`

export const semanticListyDemo: DemoDefinition = {
  component: 'listy',
  slug: '_semantic',
  title: '语义化结构',
  description: '`root` / `item` / `groupHeader` 三个语义槽同时用 `classes` 标记、用 `styles` 着色；shadow DOM 内直接可见。',
  code: semanticCode,
  render: () => {
    const legend = document.createElement('div')
    legend.className = 'listy-demo-legend'
    for (const item of [{label: 'root', color: '#1677ff'}, {label: 'item', color: '#389e0d'}, {label: 'groupHeader', color: '#1677ff'}]) {
      const entry = document.createElement('span')
      entry.textContent = `■ ${item.label}`
      entry.style.color = item.color
      legend.append(entry)
    }

    const list = listy((host) => {
      host.items = users
      host.height = 260
      host.rowKey = (user: {id: number}) => user.id
      host.sticky = true
      host.group = {key: (user: {team: string}) => user.team, title: (team: unknown) => String(team)}
      host.itemRender = (user: {name: string}) => user.name
      host.classes = {
        root: 'listy-semantic-root',
        item: 'listy-semantic-item',
        groupHeader: 'listy-semantic-group',
      }
      host.styles = {
        root: {border: '2px solid #1677ff', borderRadius: '8px', overflow: 'hidden'},
        item: {background: '#f6ffed'},
        groupHeader: {background: '#e6f4ff', color: '#1677ff'},
      }
    })

    const frameElement = document.createElement('div')
    frameElement.className = 'listy-demo'
    frameElement.append(legend, list)
    return frameElement
  },
}
