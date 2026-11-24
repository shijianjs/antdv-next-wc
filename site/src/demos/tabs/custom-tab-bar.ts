import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const items = Array.from({length: 3}, (_, index) => {
  const id = String(index + 1)
  return {
    key: id,
    label: 'Tab ' + id,
    content: 'Content of Tab Pane ' + id,
    style: index === 0 ? {height: '200px'} : undefined,
  }
})

const tabs = create('antdwc-tabs', element => {
  element.items = items
  element.renderTabBar = ({TabNavListComponent, props}) => window.h(
    'div',
    {class: 'tabs-demo-sticky'},
    [window.h(TabNavListComponent, props)],
  )
})

tabs.addEventListener('antdwc-change', event => {
  tabs.activeKey = event.detail
})

return tabs`

/** Sticky tab bar via `renderTabBar`. */
export const customTabBarTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'custom-tab-bar',
  title: '自定义页签栏',
  description:
    '`renderTabBar` 收到 `TabNavListComponent` 和它的 props；用 VNode 包一层 `position: sticky` 的容器即可固定页签头。',
  code,
  render: () => {
    const items = makeItems(3).map((item, index) => ({
      ...item,
      style: index === 0 ? {height: '200px'} : undefined,
    }))
    return create('antdwc-tabs', (element) => {
      element.items = items
      element.renderTabBar = (({TabNavListComponent, props}: {TabNavListComponent: unknown; props: Record<string, unknown>}) =>
        h('div', {class: 'tabs-demo-sticky'}, [h(TabNavListComponent as never, props)])) as never
      element.addEventListener('antdwc-change', (event) => {
        element.activeKey = (event as CustomEvent).detail
      })
    })
  },
}
