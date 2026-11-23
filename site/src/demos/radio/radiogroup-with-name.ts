import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const options = [
  { label: 'A', value: 1 },
  { label: 'B', value: 2 },
  { label: 'C', value: 3 },
  { label: 'D', value: 4 },
]

const code = `const options = [
  { label: 'A', value: 1 },
  { label: 'B', value: 2 },
  { label: 'C', value: 3 },
  { label: 'D', value: 4 },
]

return create('antdwc-radio-group', element => {
  element.options = options
  element.value = 1
  element.name = 'radiogroup'
  element.addEventListener('antdwc-change', event => {
    element.value = event.detail.target.value
  })
})`

/** A shared `name` makes the browser treat the inputs as one arrow-key navigable group. */
export const radioGroupNameDemo: DemoDefinition = {
  component: 'radio',
  slug: 'radiogroup-with-name',
  title: '单选组 name',
  description: 'name=radiogroup 让组内原生 input 真正成为同一组，方向键可在组内切换。',
  code,
  render: () => create('antdwc-radio-group', (element) => {
    element.options = options
    element.value = 1
    element.name = 'radiogroup'
    element.addEventListener('antdwc-change', (event) => {
      element.value = (event as CustomEvent).detail.target.value
    })
  }),
}
