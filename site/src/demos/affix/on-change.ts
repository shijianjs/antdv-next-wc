import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './affix-demo.css'

const code = `const status = create('span', element => {
  element.className = 'affix-demo-status'
  element.append('affixed: false')
})

const button = create('antdwc-button', element => element.append('120px to affix top'))
const affix = create('antdwc-affix')
affix.setAttribute('offset-top', '120')
affix.addEventListener('antdwc-change', event => {
  status.replaceChildren('affixed: ' + String(event.detail))
})
affix.append(button)

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(affix, status)
})`

export const onChangeAffixDemo: DemoDefinition = {
  component: 'affix',
  slug: 'on-change',
  title: '固定状态回调',
  description: '滚动页面越过分界时，antdwc-change 把 affixed 真假写到状态行。',
  code,
  render: () => {
    const status = create('span', (element) => {
      element.className = 'affix-demo-status'
      element.append('affixed: false')
    })
    const button = create('antdwc-button', (element) => element.append('120px to affix top'))
    const affix = create('antdwc-affix')
    affix.setAttribute('offset-top', '120')
    affix.addEventListener('antdwc-change', (event) => {
      status.replaceChildren(`affixed: ${String((event as CustomEvent).detail)}`)
    })
    affix.append(button)
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.align = 'flex-start'
      element.append(affix, status)
    })
  },
}
