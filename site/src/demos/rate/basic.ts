import { rate } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const rating = create('antdwc-rate', element => {
  element.value = 3
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})
return rating`

/** Value is controlled; the update event writes it back for a live rating. */
export const basicRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'basic',
  title: '基本',
  description: 'value 受控，update 事件回写自身状态。',
  code,
  render: () => rate((element) => {
    element.value = 3
  }),
}
