import { rate, rateStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './rate-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    create('antdwc-rate', rating => {
      rating.value = 3
      rating.character = '♥'
      rating.allowHalf = true
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }),
    create('antdwc-rate', rating => {
      rating.value = 3
      rating.character = 'A'
      rating.allowHalf = true
      rating.className = 'rate-demo-character-large'
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }),
    create('antdwc-rate', rating => {
      rating.value = 3
      rating.character = '好'
      rating.allowHalf = true
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }),
  )
})`

/** `character` can be any string; a host class scales the second row. */
export const characterRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'character',
  title: '其他字符',
  description: '心形、字母、中文三种字符替换默认星形。',
  code,
  render: () => {
    const stack = rateStack()
    stack.append(
      rate((rating) => {
        rating.value = 3
        rating.character = '♥'
        rating.allowHalf = true
      }),
      rate((rating) => {
        rating.value = 3
        rating.character = 'A'
        rating.allowHalf = true
        rating.className = 'rate-demo-character-large'
      }),
      rate((rating) => {
        rating.value = 3
        rating.character = '好'
        rating.allowHalf = true
      }),
    )
    return stack
  },
}
