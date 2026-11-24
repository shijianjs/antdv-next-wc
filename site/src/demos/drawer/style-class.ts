import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, paragraphs, stateLine } from './shared'
import './drawer-demo.css'

const code = `const objectDrawer = create('antdwc-drawer', element => {
  element.title = 'Custom Style Drawer'
  element.placement = 'right'
  element.styles = { body: { background: '#f5f5f5' }, footer: { background: '#fafafa' } }
  element.append(create('p', paragraph => { paragraph.textContent = 'Object styles' }))
})

const functionDrawer = create('antdwc-drawer', element => {
  element.title = 'Custom Function Drawer'
  element.placement = 'right'
  element.styles = () => ({ wrapper: { boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)' } })
  element.append(create('p', paragraph => { paragraph.textContent = 'Function styles' }))
})

const buttons = [
  create('antdwc-button', button => {
    button.textContent = 'Object Style'
    button.addEventListener('click', () => { objectDrawer.open = true })
  }),
  create('antdwc-button', button => {
    button.textContent = 'Function Style'
    button.addEventListener('click', () => { functionDrawer.open = true })
  }),
]

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(...buttons, objectDrawer, functionDrawer)
})`

/** Object styles on one drawer, callback styles on another. */
export const styleClassDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'style-class',
  title: '自定义样式',
  description: 'styles 对象给 body/footer 上色；第二个抽屉用 styles 函数按 placement 条件返回遮罩与阴影。',
  code,
  render: () => {
    const state = stateLine('style=object')
    const classes = {header: 'drawer-demo-header', body: 'drawer-demo-body'}
    const objectDrawer = drawer('Custom Style Drawer', (element) => {
      element.classes = classes
      element.styles = {
        body: {backgroundColor: '#f5f5f5'},
        footer: {backgroundColor: '#fafafa'},
      }
      element.append(...paragraphs())
      element.append(slot('footer', create('span', (node) => {
        node.textContent = 'Object styles footer'
      })))
    })
    const functionDrawer = drawer('Custom Function Drawer', (element) => {
      element.classes = classes
      element.styles = (info: {props?: {placement?: string}}) => (
        info?.props?.placement === 'right'
          ? {
              mask: {backgroundColor: 'rgba(0, 0, 0, 0.2)'},
              wrapper: {boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)'},
            }
          : {}
      )
      element.append(...paragraphs())
    })
    for (const [panel, label] of [[objectDrawer, 'object'], [functionDrawer, 'function']] as const) {
      panel.addEventListener('antdwc-update-open', (event) => {
        state.textContent = `style=${label} open=${(event as CustomEvent).detail}`
      })
    }
    const controls = create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.append(
        actionButton('Object Style', () => {
          objectDrawer.open = true
          state.textContent = 'style=object open=true'
        }),
        actionButton('Function Style', () => {
          functionDrawer.open = true
          state.textContent = 'style=function open=true'
        }, 'primary'),
      )
    })
    return demoShell(controls, objectDrawer, functionDrawer, state)
  },
}
