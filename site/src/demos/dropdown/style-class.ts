import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { placementItems, triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const items = [
  { key: '1', label: '1st menu item' },
  { key: '2', label: '2nd menu item' },
  { key: '3', label: '3rd menu item' },
]

const withObject = create('antdwc-dropdown', element => {
  element.menu = { items }
  element.styles = {
    root: { borderRadius: '10px', boxShadow: '0 4px 16px rgba(0,0,0,.12)' },
    item: { padding: '10px 14px', fontWeight: 500 },
    itemTitle: { color: '#1677ff' },
  }
  element.append(create('antdwc-button', button => {
    button.textContent = 'Styles object'
  }))
})

const withFunction = create('antdwc-dropdown', element => {
  element.menu = { items }
  element.styles = ({ props }) => ({
    root: {
      border: props.open ? '1px solid #1677ff' : '1px solid #d9d9d9',
      borderRadius: '10px',
    },
    item: { padding: '10px 14px', background: '#f0f7ff' },
  })
  element.append(create('antdwc-button', button => {
    button.textContent = 'Styles function'
  }))
})

return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'medium'
  element.append(withObject, withFunction)
})`

/** Dropdown styles as object and function. */
export const styleClassDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'style-class',
  title: '自定义样式',
  description:
    'styles 支持对象与函数；WC 版把语义样式直接写入 menu，classes 仍可用于调试但站点 class 不跨 shadow。',
  code,
  render: () => {
    const withObject = create('antdwc-dropdown', (element) => {
      element.menu = {items: placementItems}
      element.styles = {
        root: {
          borderRadius: '10px',
          boxShadow: '0 4px 16px rgba(0,0,0,.12)',
        },
        item: {padding: '10px 14px', fontWeight: 500},
        itemTitle: {color: '#1677ff'},
      }
      element.append(triggerButton('Styles object'))
    })
    const withFunction = create('antdwc-dropdown', (element) => {
      element.menu = {items: placementItems}
      element.styles = ({props}) => ({
        root: {
          border: props.open ? '1px solid #1677ff' : '1px solid #d9d9d9',
          borderRadius: '10px',
        },
        item: {padding: '10px 14px', background: '#f0f7ff'},
      })
      element.append(triggerButton('Styles function'))
    })
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'medium'
      element.append(withObject, withFunction)
    })
  },
}
