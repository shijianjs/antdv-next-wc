import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, menuShell, stateLine, type MenuItemModel} from './shared'
import './menu-demo.css'

function card(title: string, description: string) {
  return h('div', {style: {padding: '8px'}}, [
    h('div', {style: {fontWeight: 600, lineHeight: 1.4}}, title),
    h('div', {style: {color: 'rgba(0,0,0,0.45)', fontSize: '12px'}}, description),
  ])
}

const items: MenuItemModel[] = [
  {key: 'home', icon: glyph('⌂'), label: 'Home'},
  {
    key: 'features',
    label: 'Features',
    children: [
      {key: 'getting-started', label: card('Getting Started', 'Quick start guide and learn the basics.'), style: {padding: 0}},
      {key: 'components', label: card('Components', 'Explore our component library.'), style: {padding: 0}},
      {key: 'templates', label: card('Templates', 'Ready-to-use template designs.'), style: {padding: 0}},
    ],
  },
  {
    key: 'resources',
    label: 'Resources',
    children: [
      {key: 'blog', label: card('Blog', 'Latest updates and articles.'), style: {padding: 0}},
      {key: 'community', label: card('Community', 'Join our developer community.'), style: {padding: 0}},
    ],
  },
]

const code = `function card(title, description) {
  return h('div', { style: { padding: '8px' } }, [
    h('div', { style: { fontWeight: 600, lineHeight: 1.4 } }, title),
    h('div', { style: { color: 'rgba(0,0,0,0.45)', fontSize: '12px' } }, description),
  ])
}

const items = [
  { key: 'home', icon: h('span', { className: 'menu-demo-glyph' }, '⌂'), label: 'Home' },
  { key: 'features', label: 'Features', children: [
    { key: 'getting-started', label: card('Getting Started', 'Quick start guide and learn the basics.'), style: { padding: 0 } },
    { key: 'components', label: card('Components', 'Explore our component library.'), style: { padding: 0 } },
    { key: 'templates', label: card('Templates', 'Ready-to-use template designs.'), style: { padding: 0 } },
  ] },
  { key: 'resources', label: 'Resources', children: [
    { key: 'blog', label: card('Blog', 'Latest updates and articles.'), style: { padding: 0 } },
    { key: 'community', label: card('Community', 'Join our developer community.'), style: { padding: 0 } },
  ] },
]

const popupRender = (node, info) => {
  const title = info.item?.title || info.item?.key || ''
  return h('div', {
    style: {
      padding: '12px', minWidth: '480px', background: '#fff', borderRadius: '8px',
      boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
    },
  }, [
    h('div', {
      style: { paddingBottom: '8px', borderBottom: '1px solid #f0f0f0', fontWeight: 600 },
    }, title),
    node,
  ])
}

const state = create('div', node => {
  node.className = 'menu-demo-state'
  node.textContent = 'popup: custom card grid'
})
const menu = create('antdwc-menu', node => {
  node.mode = 'horizontal'
  node.items = items
  node.popupRender = popupRender
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(menu, state)
})`

/** Replace the submenu popup chrome and put cards into each leaf label. */
export const customPopupRenderMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'custom-popup-render',
  title: '自定义弹出内容',
  description: '`popupRender` 用标题栏包裹原菜单列表，叶子项 `label` 直接是卡片 VNode；悬停 Features 查看。',
  code,
  render: () => {
    const state = stateLine('popup: custom card grid')
    const element = create('antdwc-menu', (node) => {
      node.mode = 'horizontal'
      node.items = items
      node.popupRender = (content, info) => {
        const title = info.item?.title || info.item?.key || ''
        return h('div', {
          style: {
            padding: '12px', minWidth: '480px', background: '#fff', borderRadius: '8px',
            boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
          },
        }, [
          h('div', {
            className: 'menu-demo-popup-title',
            style: {paddingBottom: '8px', borderBottom: '1px solid #f0f0f0', fontWeight: 600},
          }, title),
          content,
        ])
      }
    })
    return menuShell(element, state)
  },
}
