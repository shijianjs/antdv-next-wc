import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './alert-demo.css'

const code = `const content = create('div', element => {
  element.className = 'alert-demo-marquee-content'
  element.append('I can be a Vue component, multiple components, or just some text.')
})

const marquee = create('div', element => {
  element.className = 'alert-demo-marquee'
  element.append(content)
})

const alert = create('antdwc-alert', element => {
  element.banner = true
})
alert.append(slot('title', marquee))
return alert`

/** Title slot can hold arbitrary light-DOM nodes; CSS animation lives on the page. */
export const loopBannerAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'loop-banner',
  title: '轮播公告',
  description: '标题插槽里放一个 marquee 节点，动画由站点 CSS 提供，Alert 只管 banner 布局。',
  code,
  render: () => {
    const content = create('div', (element) => {
      element.className = 'alert-demo-marquee-content'
      element.append('I can be a Vue component, multiple components, or just some text.')
    })
    const marquee = create('div', (element) => {
      element.className = 'alert-demo-marquee'
      element.append(content)
    })
    const alert = create('antdwc-alert', (element) => {
      element.banner = true
    })
    alert.append(slot('title', marquee))
    return alert
  },
}
