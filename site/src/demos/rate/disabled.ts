import { rate } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-rate', element => {
  element.value = 2
  element.disabled = true
})`

/** Read-only rating: no pointer or keyboard interaction. */
export const disabledRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'disabled',
  title: '只读',
  description: 'disabled 后无法交互，仅展示 2 星。',
  code,
  render: () => rate((element) => {
    element.value = 2
    element.disabled = true
  }),
}
