import { rate } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-rate', element => {
  element.value = 2.5
  element.allowHalf = true
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})`

/** `allowHalf` makes the click target a half star. */
export const halfRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'half',
  title: '半星',
  description: '值为 2.5，allowHalf 开启半星命中。',
  code,
  render: () => rate((element) => {
    element.value = 2.5
    element.allowHalf = true
  }),
}
