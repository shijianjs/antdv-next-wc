import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {type TabItem, stateLine} from './shared'
import './tabs-demo.css'

const items: TabItem[] = Array.from({length: 30}, (_, index) => ({
  key: String(index),
  label: `Tab-${index}`,
  content: `Content of tab ${index}`,
  disabled: index === 28,
}))

const code = `const items = Array.from({length: 30}, (_, index) => ({
  key: String(index),
  label: 'Tab-' + index,
  content: 'Content of tab ' + index,
  disabled: index === 28,
}))

const tabs = create('antdwc-tabs', element => {
  element.items = items
  element.activeKey = '0'
  const popupRender = (_, {restTabs, onClose}) => {
    const rows = restTabs.map(tab => window.h('button', {
      class: 'tabs-demo-more-item',
      disabled: tab.disabled,
      onClick: () => {
        element.activeKey = tab.key
        state.textContent = 'active: ' + tab.key
        onClose()
      },
    }, String(tab.label)))
    const list = window.h('div', {class: 'tabs-demo-more-list'}, rows)
    let emptyElement = null
    const empty = window.h('div', {
      class: 'tabs-demo-more-empty',
      style: {display: 'none'},
      ref: element => { emptyElement = element },
    }, 'No matching tabs')
    const search = window.h('input', {
      placeholder: 'Search tabs...',
      onInput: event => {
        const keyword = event.target.value.toLowerCase()
        const container = event.target.closest('.tabs-demo-more')
        let visible = 0
        for (const row of container.querySelectorAll('.tabs-demo-more-item')) {
          const label = String(row.textContent).toLowerCase()
          const match = label.includes(keyword)
          row.style.display = match ? '' : 'none'
          if (match) visible += 1
        }
        if (emptyElement) emptyElement.style.display = visible ? 'none' : 'block'
      },
    })
    return window.h('div', {class: 'tabs-demo-more'}, [
      window.h('div', {class: 'tabs-demo-more-search'}, [search]),
      list,
      empty,
    ])
  }
  element.more = {trigger: 'click', placement: 'bottomLeft', popupRender}
  element.addEventListener('antdwc-change', event => {
    element.activeKey = event.detail
    state.textContent = 'active: ' + event.detail
  })
})

const state = create('div', element => {
  element.className = 'tabs-demo-state'
  element.textContent = 'active: 0'
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(tabs, state)
})`

/** Custom overflow menu with in-popup search. */
export const popupRenderSearchTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'popup-render-search',
  title: '折叠菜单搜索',
  description:
    '`more.popupRender` 收到 `{restTabs, onClose}`；弹出层用 VNode 构造搜索框和条目，输入时直接过滤行，点条目回写 `activeKey` 并关闭。',
  code,
  render: () => {
    const state = stateLine('active: 0')
    const tabs = create('antdwc-tabs', (element) => {
      element.items = items
      element.activeKey = '0'
      const popupRender = (_: unknown, {restTabs, onClose}: {restTabs: TabItem[]; onClose: () => void}) => {
        const rows = restTabs.map(tab => h('button', {
          class: 'tabs-demo-more-item',
          disabled: tab.disabled,
          onClick: () => {
            element.activeKey = tab.key
            state.textContent = `active: ${tab.key}`
            onClose()
          },
        }, String(tab.label)))
        const list = h('div', {class: 'tabs-demo-more-list'}, rows)
        let emptyElement: HTMLElement | null = null
        const empty = h('div', {
          class: 'tabs-demo-more-empty',
          style: {display: 'none'},
          ref: (element) => {
            emptyElement = element as HTMLElement
          },
        }, 'No matching tabs')
        const search = h('input', {
          placeholder: 'Search tabs...',
          onInput: (event: Event) => {
            const keyword = (event.target as HTMLInputElement).value.toLowerCase()
            const container = (event.target as HTMLElement).closest('.tabs-demo-more') as HTMLElement
            let visible = 0
            for (const row of container.querySelectorAll<HTMLElement>('.tabs-demo-more-item')) {
              const match = String(row.textContent).toLowerCase().includes(keyword)
              row.style.display = match ? '' : 'none'
              if (match) visible += 1
            }
            if (emptyElement) emptyElement.style.display = visible ? 'none' : 'block'
          },
        })
        return h('div', {class: 'tabs-demo-more'}, [
          h('div', {class: 'tabs-demo-more-search'}, [search]),
          list,
          empty,
        ])
      }
      element.more = {trigger: 'click', placement: 'bottomLeft', popupRender} as never
      element.addEventListener('antdwc-change', (event) => {
        element.activeKey = (event as CustomEvent).detail
        state.textContent = `active: ${element.activeKey}`
      })
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(tabs, state)
    })
  },
}
