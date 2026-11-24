import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {menu, menuShell, stateLine, type MenuItemModel} from './shared'
import './menu-demo.css'

const items: MenuItemModel[] = [
  {
    key: 'sub1',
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
      {
        key: 'g2',
        label: 'Item 2',
        type: 'group',
        children: [
          {key: '3', label: 'Option 3'},
          {key: '4', label: 'Option 4'},
        ],
      },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    children: [
      {key: '5', label: 'Option 5'},
      {key: '6', label: 'Option 6'},
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          {key: '7', label: 'Option 7'},
          {key: '8', label: 'Option 8'},
        ],
      },
    ],
  },
  {type: 'divider'},
  {
    key: 'sub4',
    label: 'Navigation Three',
    children: [
      {key: '9', label: 'Option 9'},
      {key: '10', label: 'Option 10'},
      {key: '11', label: 'Option 11'},
      {key: '12', label: 'Option 12'},
    ],
  },
  {
    key: 'grp',
    label: 'Group',
    type: 'group',
    children: [
      {key: '13', label: 'Option 13'},
      {key: '14', label: 'Option 14'},
    ],
  },
]

const code = `const items = [
  { key: 'sub1', label: 'Navigation One', children: [
    { key: 'g1', label: 'Item 1', type: 'group', children: [
      { key: '1', label: 'Option 1' }, { key: '2', label: 'Option 2' },
    ] },
    { key: 'g2', label: 'Item 2', type: 'group', children: [
      { key: '3', label: 'Option 3' }, { key: '4', label: 'Option 4' },
    ] },
  ] },
  { key: 'sub2', label: 'Navigation Two', children: [
    { key: '5', label: 'Option 5' }, { key: '6', label: 'Option 6' },
    { key: 'sub3', label: 'Submenu', children: [
      { key: '7', label: 'Option 7' }, { key: '8', label: 'Option 8' },
    ] },
  ] },
  { type: 'divider' },
  { key: 'sub4', label: 'Navigation Three', children: [
    { key: '9', label: 'Option 9' }, { key: '10', label: 'Option 10' },
    { key: '11', label: 'Option 11' }, { key: '12', label: 'Option 12' },
  ] },
  { key: 'grp', label: 'Group', type: 'group', children: [
    { key: '13', label: 'Option 13' }, { key: '14', label: 'Option 14' },
  ] },
]

const state = create('div', node => {
  node.className = 'menu-demo-state'
  node.textContent = 'renderers: label / extra / icon'
})
const menu = create('antdwc-menu', node => {
  node.mode = 'inline'
  node.items = items
  node.defaultOpenKeys = ['sub1']
  node.defaultSelectedKeys = ['1']
  node.styles = { root: { width: '320px' } }
  node.labelRender = item => h('span', { style: { fontWeight: 500 } }, item.label)
  node.extraRender = item => {
    if (!item?.key || item.children || item.type === 'group') return null
    return h('span', { style: { color: '#1677ff', fontSize: '12px' } }, '#' + item.key)
  }
  node.iconRender = item => item?.key
    ? h('span', {
        style: {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: '16px', height: '16px', borderRadius: '50%', color: '#fff',
          background: '#1677ff', fontSize: '10px',
        },
      }, '◷')
    : null
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(menu, state)
})`

/** Render-prop replace `labelRender` / `extraRender` / `iconRender`. */
export const slotRenderMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'slot-render',
  title: '自定义渲染',
  description: '`labelRender`、`extraRender` 与 `iconRender` 用回调替代 Vue 插槽；叶子项追加 key 徽标，所有 key 项换成时钟图标。',
  code,
  render: () => {
    const state = stateLine('renderers: label / extra / icon')
    const element = menu('320px', (node) => {
      node.mode = 'inline'
      node.items = items
      node.defaultOpenKeys = ['sub1']
      node.defaultSelectedKeys = ['1']
      node.labelRender = (item) => h('span', {style: {fontWeight: 500}}, item.label)
      node.extraRender = (item) => {
        if (!item?.key || item.children || item.type === 'group') return null
        return h('span', {style: {color: '#1677ff', fontSize: '12px'}}, `#${item.key}`)
      }
      node.iconRender = (item) => item?.key
        ? h('span', {
          style: {
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '16px', height: '16px', borderRadius: '50%', color: '#fff',
            background: '#1677ff', fontSize: '10px',
          },
        }, '◷')
        : null
    })
    return menuShell(element, state)
  },
}
