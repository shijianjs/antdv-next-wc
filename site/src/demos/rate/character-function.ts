import { rate, rateStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const faces = ['😞', '😞', '😐', '🙂', '😄']

const code = `const faces = ['😞', '😞', '😐', '🙂', '😄']

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    create('antdwc-rate', rating => {
      rating.value = 2
      rating.character = ({ index = 0 }) => index + 1
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }),
    create('antdwc-rate', rating => {
      rating.value = 3
      rating.character = ({ index = 0 }) => faces[index]
      rating.addEventListener('antdwc-update-value', event => { rating.value = event.detail })
    }),
  )
})`

/** A function character receives the current index; strings keep it renderer-safe. */
export const characterFunctionRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'character-function',
  title: '自定义字符函数',
  description: '第一行返回序号，第二行按 index 返回表情。',
  code,
  render: () => {
    const stack = rateStack()
    stack.append(
      rate((rating) => {
        rating.value = 2
        rating.character = ({ index = 0 }) => index + 1
      }),
      rate((rating) => {
        rating.value = 3
        rating.character = ({ index = 0 }) => faces[index] ?? ''
      }),
    )
    return stack
  },
}
