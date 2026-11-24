import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, row, stack, stateLine} from './shared'
import './message-demo.css'

const code = `const message = window.antdwcMessage
let enabled = true
let threshold = 3

function applyConfig() {
  message.config({
    stack: enabled ? {threshold} : false,
  })
}

const toggle = create('antdwc-switch', element => {
  element.checked = enabled
  element.addEventListener('antdwc-update-checked', event => {
    enabled = event.detail
    element.checked = enabled
    applyConfig()
  })
})

const thresholdInput = create('antdwc-input-number', element => {
  element.value = threshold
  element.min = 1
  element.max = 10
  element.step = 1
  element.addEventListener('antdwc-update-value', event => {
    threshold = Number(event.detail) || 1
    element.value = threshold
    applyConfig()
  })
})

const opener = create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Open the message box'
  element.addEventListener('click', () => {
    message.destroy()
    applyConfig()
    for (let index = 0; index < 6; index += 1) {
      message.open({
        content: 'This is the content of the message. ' + (index + 1),
        duration: 0,
      })
    }
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(toggle, thresholdInput, opener)
})`

/** Stacked messages with a configurable collapse threshold. */
export const stackMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'stack',
  title: '堆叠',
  description:
    '`antdwcMessage.config({stack})` 控制堆叠；超过 `threshold` 的消息会收起，关闭堆叠后逐条排列。',
  code,
  render: () => {
    let enabled = true
    let threshold = 3
    const state = stateLine('stack: true, threshold: 3')

    const toggle = create('antdwc-switch', (element) => {
      element.checked = enabled
      element.addEventListener('antdwc-update-checked', (event) => {
        enabled = (event as CustomEvent<boolean>).detail
        element.checked = enabled
        state.textContent = `stack: ${enabled}, threshold: ${threshold}`
      })
    })

    const thresholdInput = create('antdwc-input-number', (element) => {
      element.value = threshold
      element.min = 1
      element.max = 10
      element.step = 1
      element.addEventListener('antdwc-update-value', (event) => {
        threshold = Number((event as CustomEvent).detail) || 1
        element.value = threshold
        state.textContent = `stack: ${enabled}, threshold: ${threshold}`
      })
    })

    return stack(
      row(create('span', (element) => {
        element.textContent = 'Enabled:'
      }), toggle),
      row(create('span', (element) => {
        element.textContent = 'Threshold:'
      }), thresholdInput),
      button('Open the message box', () => {
        window.antdwcMessage.destroy()
        window.antdwcMessage.config({stack: enabled ? {threshold} : false})
        for (let index = 0; index < 6; index += 1) {
          window.antdwcMessage.open({
            content: `This is the content of the message. ${index + 1}`,
            duration: 0,
          })
        }
      }, 'primary'),
      state,
    )
  },
}
