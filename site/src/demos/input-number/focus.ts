import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const number = create('antdwc-input-number', element => {
  element.value = 999
  element.className = 'input-number-demo-wide'
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})

const focusWith = options => create('antdwc-button', element => {
  element.append(options.label)
  element.addEventListener('click', () => {
    number.focus(options.focus)
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'small'
      row.append(
        focusWith({label: 'Focus at first', focus: {cursor: 'start'}}),
        focusWith({label: 'Focus at last', focus: {cursor: 'end'}}),
        focusWith({label: 'Focus to select all', focus: {cursor: 'all'}}),
        focusWith({label: 'Focus prevent scroll', focus: {preventScroll: true}}),
      )
    }),
    number,
  )
})`

/** Exposed focus(options) forwards to the underlying InputNumber instance. */
export const focusInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'focus',
  title: '聚焦',
  description: '按钮调用宿主暴露的 focus({cursor})，把光标放到开头、结尾或全选。',
  code,
  render: () => {
    const number = create('antdwc-input-number', (element) => {
      element.value = 999
      element.className = 'input-number-demo-wide'
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
      })
    })
    const focusWith = (label: string, focus: Record<string, unknown>) => create('antdwc-button', (element) => {
      element.append(label)
      element.addEventListener('click', () => {
        ;(number as unknown as { focus: (options: Record<string, unknown>) => void }).focus(focus)
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        create('antdwc-flex', (row) => {
          row.wrap = true
          row.gap = 'small'
          row.append(
            focusWith('Focus at first', { cursor: 'start' }),
            focusWith('Focus at last', { cursor: 'end' }),
            focusWith('Focus to select all', { cursor: 'all' }),
            focusWith('Focus prevent scroll', { preventScroll: true }),
          )
        }),
        number,
      )
    })
  },
}
