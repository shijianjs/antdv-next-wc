import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {menuShell, stateLine, type MenuItemModel} from './shared'
import './menu-demo.css'

const items: MenuItemModel[] = [
  {
    key: 'SubMenu',
    label: 'Navigation One',
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          {key: '1', label: 'Option 1'},
          {key: '2', label: 'Option 2'},
        ],
      },
    ],
  },
  {key: 'mail', label: 'Navigation Two'},
]

const classes = {
  root: 'menu-style-root',
  item: 'menu-style-item',
  subMenu: {item: 'menu-style-sub-item'},
}

const styles = {
  root: {border: '1px solid #f0f0f0', padding: '8px', borderRadius: '4px'},
  item: {color: '#1677ff'},
  subMenu: {item: {color: '#fa541c'}},
}

const code = `const items = [
  { key: 'SubMenu', label: 'Navigation One', children: [
    { key: 'g1', label: 'Item 1', type: 'group', children: [
      { key: '1', label: 'Option 1' }, { key: '2', label: 'Option 2' },
    ] },
  ] },
  { key: 'mail', label: 'Navigation Two' },
]

const classes = {
  root: 'menu-style-root',
  item: 'menu-style-item',
  subMenu: { item: 'menu-style-sub-item' },
}
const styles = {
  root: { border: '1px solid #f0f0f0', padding: '8px', borderRadius: '4px' },
  item: { color: '#1677ff' },
  subMenu: { item: { color: '#fa541c' } },
}
const stylesFn = info => {
  const hasSub = info.props.items?.[0]?.children
  return { root: { backgroundColor: hasSub ? 'rgba(240,249,255,0.6)' : '#fff' } }
}

const first = create('antdwc-menu', node => {
  node.items = items
  node.classes = classes
  node.styles = styles
})
const second = create('antdwc-menu', node => {
  node.mode = 'inline'
  node.items = items
  node.classes = classes
  node.styles = stylesFn
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(
    first, second,
    create('div', child => {
      child.className = 'menu-demo-state'
      child.textContent = 'root / item / subMenu.item'
    }),
  )
})`

/** Object and function forms of `classes` / `styles`. */
export const styleClassMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'style-class',
  title: '语义化样式',
  description: '两个菜单共用 `classes`；第一个传对象 `styles`（root/item/subMenu.item），第二个传函数 `styles` 按 items 计算根背景。',
  code,
  render: () => {
    const first = create('antdwc-menu', (node) => {
      node.items = items
      node.classes = classes as never
      node.styles = styles as never
    })
    const second = create('antdwc-menu', (node) => {
      node.mode = 'inline'
      node.items = items
      node.classes = classes as never
      node.styles = ((info: {props: {items?: MenuItemModel[]}}) => {
        const hasSub = Boolean(info.props.items?.[0]?.children)
        return {root: {backgroundColor: hasSub ? 'rgba(240,249,255,0.6)' : '#fff'}}
      }) as never
    })
    return menuShell(first, second, stateLine('root / item / subMenu.item'))
  },
}
