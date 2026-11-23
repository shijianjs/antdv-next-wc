import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const options = [
  { label: 'Hangzhou', value: 'a' },
  { label: 'Shanghai', value: 'b' },
  { label: 'Beijing', value: 'c' },
  { label: 'Chengdu', value: 'd' },
]

const code = `const options = [
  { label: 'Hangzhou', value: 'a' },
  { label: 'Shanghai', value: 'b' },
  { label: 'Beijing', value: 'c' },
  { label: 'Chengdu', value: 'd' },
]

return create('div', element => {
  element.className = 'radio-stack'
  element.append(
    create('antdwc-radio-group', group => {
      group.options = options
      group.optionType = 'button'
      group.size = 'small'
      group.value = 'a'
    }),
    create('antdwc-radio-group', group => {
      group.options = options
      group.optionType = 'button'
      group.value = 'a'
    }),
    create('antdwc-radio-group', group => {
      group.options = options
      group.optionType = 'button'
      group.size = 'large'
      group.value = 'a'
      group.disabled = true
    }),
  )
})`

/** Button groups accept the same small / middle / large sizing as inputs. */
export const radioSizeDemo: DemoDefinition = {
  component: 'radio',
  slug: 'size',
  title: '尺寸',
  description: 'small、默认、large 三档，large 组同时禁用。',
  code,
  render: () => create('div', (element) => {
    element.className = 'radio-stack'
    element.append(
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.optionType = 'button'
        group.size = 'small'
        group.value = 'a'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.optionType = 'button'
        group.value = 'a'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.optionType = 'button'
        group.size = 'large'
        group.value = 'a'
        group.disabled = true
      }),
    )
  }),
}
