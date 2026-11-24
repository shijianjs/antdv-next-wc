import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `let disabled = true
const button = create('antdwc-button', element => { element.append('Enable') })
const tooltip = create('antdwc-tooltip', element => {
  element.title = ''
  element.append(create('span', trigger => { trigger.className = 'tooltip-demo-basic'; trigger.append(button) }))
})
button.addEventListener('antdwc-click', () => {
  disabled = !disabled
  tooltip.title = disabled ? '' : 'prompt text'
  button.replaceChildren(disabled ? 'Enable' : 'Disable')
})
return tooltip`

export const disabledTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'disabled',
  title: '禁用',
  description: 'title 为空字符串时不弹层；按钮切换后在文本与空字符串之间切换。',
  code,
  render: () => {
    let disabled = true
    const button = create('antdwc-button', (element) => { element.append('Enable') })
    const tooltip = create('antdwc-tooltip', (element) => {
      element.title = ''
      element.append(create('span', (trigger) => {
        trigger.className = 'tooltip-demo-basic'
        trigger.append(button)
      }))
    })
    button.addEventListener('antdwc-click', () => {
      disabled = !disabled
      tooltip.title = disabled ? '' : 'prompt text'
      button.replaceChildren(disabled ? 'Enable' : 'Disable')
    })
    return tooltip
  },
}
