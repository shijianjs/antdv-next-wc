import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine, timeText, timeOf} from './shared'
import './time-picker-demo.css'

const code = `const picker = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.changeOnScroll = true
  element.needConfirm = false
})

const state = create('div', element => {
  element.className = 'time-picker-demo-state'
  element.textContent = '滚动列即可改变数值'
})

picker.addEventListener('antdwc-change', event => {
  state.textContent = 'value: ' + (event.detail?.[1] ?? 'none')
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(picker, state)
})`

/** Scrolling a column commits immediately. */
export const changeOnScrollTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'change-on-scroll',
  title: '滚动改变值',
  description: '`changeOnScroll` + `needConfirm=false`：鼠标滚轮停在哪一列就直接改哪一列，点选后立即提交。',
  code,
  render: () => {
    const state = stateLine('滚动列即可改变数值')
    const picker = create('antdwc-time-picker', (element) => {
      element.defaultValue = timeOf(12, 8, 23)
      element.changeOnScroll = true
      element.needConfirm = false
      element.addEventListener('antdwc-change', (event) => {
        const detail = (event as CustomEvent<[unknown, string]>).detail
        state.textContent = `value: ${detail?.[1] ?? timeText(detail?.[0])}`
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(picker, state)
    })
  },
}
