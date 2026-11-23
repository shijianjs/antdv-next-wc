import { create } from '../../dom'
import { rate, rateStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const row = (rating, text) => create('antdwc-flex', element => {
  element.gap = 'medium'
  element.align = 'center'
  element.append(rating, create('span', label => label.append(text)))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    row(create('antdwc-rate', rating => {
      rating.value = 3
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }), 'allowClear: true'),
    row(create('antdwc-rate', rating => {
      rating.value = 3
      rating.allowClear = false
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }), 'allowClear: false'),
  )
})`

/** Clicking the same star clears it unless `allowClear` is disabled. */
export const clearRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'clear',
  title: '清除',
  description: '默认允许再次点击清除，第二行关闭 allowClear。',
  code,
  render: () => {
    const row = (rating: HTMLElement, text: string) =>
      create('antdwc-flex', (element) => {
        element.gap = 'medium'
        element.align = 'center'
        element.append(rating, create('span', (label) => label.append(text)))
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'medium'
      element.append(
        row(rate((rating) => { rating.value = 3 }), 'allowClear: true'),
        row(rate((rating) => {
          rating.value = 3
          rating.allowClear = false
        }), 'allowClear: false'),
      )
    })
  },
}
