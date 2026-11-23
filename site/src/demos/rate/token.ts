import { rate } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './rate-demo.css'

const code = `return create('antdwc-rate', element => {
  element.value = 2.5
  element.allowHalf = true
  element.className = 'rate-demo-token'
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})`

/** Upstream uses ConfigProvider component tokens; WC has no ConfigProvider element,
 *  so the demo sets inherited CSS variables and a host class instead. */
export const tokenRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'component-token',
  title: '组件 Token',
  description: '没有 ConfigProvider，用宿主 CSS 的 zoom + hue-rotate 近似，不是真实 token 通路。',
  code,
  render: () => rate((element) => {
    element.value = 2.5
    element.allowHalf = true
    element.className = 'rate-demo-token'
  }),
}
