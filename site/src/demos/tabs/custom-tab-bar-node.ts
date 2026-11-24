import {h, type VNode} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {type TabItem, makeItems, stateLine} from './shared'
import './tabs-demo.css'

const code = `let items = [
  {key: '1', label: 'Tab 1', content: 'Content of Tab Pane 1'},
  {key: '2', label: 'Tab 2', content: 'Content of Tab Pane 2'},
  {key: '3', label: 'Tab 3', content: 'Content of Tab Pane 3'},
]

const tabs = create('antdwc-tabs', element => {
  element.items = items
  element.renderTabBar = ({TabNavListComponent, props}) => window.h(TabNavListComponent, props, {
    default: node => {
      const key = String(node?.props?.['data-node-key'] ?? '')
      return window.h('div', {
        class: 'tabs-demo-drag',
        draggable: true,
        onDragstart: event => {
          event.dataTransfer?.setData('text/plain', key)
          event.currentTarget.classList.add('is-dragging')
        },
        onDragend: event => event.currentTarget.classList.remove('is-dragging'),
        onDragover: event => event.preventDefault(),
        onDrop: event => {
          const from = event.dataTransfer?.getData('text/plain')
          const over = key
          if (!from || !over || from === over) return
          const fromIndex = items.findIndex(item => item.key === from)
          const overIndex = items.findIndex(item => item.key === over)
          if (fromIndex < 0 || overIndex < 0) return
          const next = items.slice()
          const moved = next.splice(fromIndex, 1)[0]
          next.splice(overIndex, 0, moved)
          items = next
          element.items = items
          state.textContent = 'order: ' + items.map(item => item.key).join(', ')
        },
      }, [node])
    },
  })
})

const state = create('div', element => {
  element.className = 'tabs-demo-state'
  element.textContent = 'order: 1, 2, 3'
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(tabs, state)
})`

/** Draggable tab order through a custom node wrapper. */
export const customTabBarNodeTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'custom-tab-bar-node',
  title: '自定义页签节点',
  description:
    '`renderTabBar` 的默认作用域插槽拿到原始 node，用 `node.props["data-node-key"]` 识别页签，再包一个可拖拽容器；drop 后重排 `items` 并回写。',
  code,
  render: () => {
    let items: TabItem[] = makeItems(3)
    const state = stateLine('order: 1, 2, 3')
    const tabs = create('antdwc-tabs', (element) => {
      element.items = items
      element.renderTabBar = (({TabNavListComponent, props}: {TabNavListComponent: unknown; props: Record<string, unknown>}) =>
        h(TabNavListComponent as never, props, {
          default: (node: VNode) => {
            const key = String(node?.props?.['data-node-key'] ?? '')
            return h('div', {
              class: 'tabs-demo-drag',
              draggable: true,
              onDragstart: (event: DragEvent) => {
                event.dataTransfer?.setData('text/plain', key)
                ;(event.currentTarget as HTMLElement).classList.add('is-dragging')
              },
              onDragend: (event: DragEvent) => {
                ;(event.currentTarget as HTMLElement).classList.remove('is-dragging')
              },
              onDragover: (event: DragEvent) => event.preventDefault(),
              onDrop: (event: DragEvent) => {
                const from = event.dataTransfer?.getData('text/plain')
                const over = key
                if (!from || !over || from === over) return
                const fromIndex = items.findIndex(item => item.key === from)
                const overIndex = items.findIndex(item => item.key === over)
                if (fromIndex < 0 || overIndex < 0) return
                const next = items.slice()
                const moved = next.splice(fromIndex, 1)[0]!
                next.splice(overIndex, 0, moved)
                items = next
                element.items = items
                state.textContent = `order: ${items.map(item => item.key).join(', ')}`
              },
            }, [node])
          },
        } as never)) as never
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(tabs, state)
    })
  },
}
