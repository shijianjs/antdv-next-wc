import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './empty-demo.css'

const code = `const makeDefault = () => create('antdwc-empty')

const makeCustom = () => create('div', element => {
  element.className = 'empty-demo-custom'
  element.append(create('span', icon => icon.append('🙂')), create('p', text => text.append('Data Not Found')))
})

const holder = create('div', element => {
  element.append(makeCustom())
})

const toggle = create('antdwc-switch', element => {
  element.checked = true
  element.checkedChildren = 'customize'
  element.unCheckedChildren = 'default'
  element.addEventListener('antdwc-update-checked', event => {
    holder.replaceChildren(event.detail ? makeCustom() : makeDefault())
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(toggle, create('antdwc-divider'), holder)
})`

/** There is no ConfigProvider element in WC, so this demo swaps the rendered empty
 *  node directly instead of changing a global `renderEmpty` context. */
export const configProviderEmptyDemo: DemoDefinition = {
  component: 'empty',
  slug: 'config-provider',
  title: '全局配置',
  description: 'WC 没有 ConfigProvider，用 Switch 直接切换自定义/默认空状态。',
  code,
  render: () => {
    const makeDefault = () => create('antdwc-empty')
    const makeCustom = () => create('div', (element) => {
      element.className = 'empty-demo-custom'
      element.append(create('span', (icon) => icon.append('🙂')), create('p', (text) => text.append('Data Not Found')))
    })
    const holder = create('div')
    holder.append(makeCustom())
    const toggle = create('antdwc-switch', (element) => {
      element.checked = true
      element.checkedChildren = 'customize'
      element.unCheckedChildren = 'default'
      element.addEventListener('antdwc-update-checked', (event) => {
        holder.replaceChildren((event as CustomEvent).detail ? makeCustom() : makeDefault())
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(toggle, create('antdwc-divider'), holder)
    })
  },
}
