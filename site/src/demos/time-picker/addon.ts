import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'
import './time-picker-demo.css'

const code = `const picker = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.open = true
  element.addEventListener('antdwc-update-open', event => {
    element.open = event.detail
  })
  element.append(slot('renderExtraFooter', create('antdwc-button', button => {
    button.size = 'small'
    button.type = 'primary'
    button.textContent = 'OK'
    button.addEventListener('click', () => {
      element.open = false
      element.dispatchEvent(new CustomEvent('antdwc-update-open', {detail: false}))
    })
  })))
})

return picker`

/** Footer slot with a button that closes the panel. */
export const addonTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'addon',
  title: '附加内容',
  description:
    '`renderExtraFooter` 槽位在面板底部放一个按钮；`open` 由示例接管，按钮点击后同时写回 `open=false` 并派发 `antdwc-update-open`。',
  code,
  render: () => create('antdwc-time-picker', (element) => {
    element.defaultValue = timeOf(12, 8, 23)
    element.open = true
    element.addEventListener('antdwc-update-open', (event) => {
      element.open = (event as CustomEvent<boolean>).detail
    })
    element.append(
      slot(
        'renderExtraFooter',
        create('antdwc-button', (button) => {
          button.size = 'small'
          button.type = 'primary'
          button.textContent = 'OK'
          button.addEventListener('click', () => {
            element.open = false
            element.dispatchEvent(new CustomEvent('antdwc-update-open', {detail: false}))
          })
        }),
      ),
    )
  }),
}
