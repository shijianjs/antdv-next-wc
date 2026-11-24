import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const header = create('div', element => {
  element.textContent = 'Custom Header · rendered outside the popup in the WC build'
  element.style.fontSize = '12px'
  element.style.color = '#8c8c8c'
})

const mentions = create('antdwc-mentions', element => {
  element.style.width = '100%'
  element.placeholder = 'Type @ to open the custom popup'
  element.options = [
    { value: 'afc163', label: 'Custom Header · afc163' },
    { value: 'zombieJ', label: 'Custom Header · zombieJ' },
    { value: 'yesmeck', label: 'Custom Header · yesmeck' },
  ]
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(header, mentions)
})`

/** Custom popup header, expressed above the input in the WC build. */
export const popupRenderMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'popup-render',
  title: '自定义弹出层',
  description:
    '上游 popupRender 接收 VNode 菜单并在浮层内加自定义头部；WC 版不跨 VNode 边界，把头部说明放在输入框上方，选项标签保持“Custom Header · 用户”。',
  code,
  render: () => {
    const header = create('div', (element) => {
      element.textContent = 'Custom Header · rendered outside the popup in the WC build'
      element.style.fontSize = '12px'
      element.style.color = '#8c8c8c'
    })
    const mentions = create('antdwc-mentions', (element) => {
      element.style.width = '100%'
      element.placeholder = 'Type @ to open the custom popup'
      element.options = [
        {value: 'afc163', label: 'Custom Header · afc163'},
        {value: 'zombieJ', label: 'Custom Header · zombieJ'},
        {value: 'yesmeck', label: 'Custom Header · yesmeck'},
      ]
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(header, mentions)
    })
  },
}
