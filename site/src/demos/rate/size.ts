import { rate, rateStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'small'
  element.append(
    create('antdwc-rate', rating => {
      rating.value = 3
      rating.size = 'large'
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }),
    create('antdwc-rate', rating => {
      rating.value = 3
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }),
    create('antdwc-rate', rating => {
      rating.value = 3
      rating.size = 'small'
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }),
  )
})`

/** Three sizes share the same interaction, only the star scale changes. */
export const sizeRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'size',
  title: '三种尺寸',
  description: 'large / 默认 / small 三行对比。',
  code,
  render: () => {
    const stack = rateStack('small')
    stack.append(
      rate((rating) => {
        rating.value = 3
        rating.size = 'large'
      }),
      rate((rating) => {
        rating.value = 3
      }),
      rate((rating) => {
        rating.value = 3
        rating.size = 'small'
      }),
    )
    return stack
  },
}
