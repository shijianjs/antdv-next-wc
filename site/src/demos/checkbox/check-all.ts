import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const plainOptions = ['Apple', 'Pear', 'Orange']

const code = `const plainOptions = ['Apple', 'Pear', 'Orange']
let list = ['Apple', 'Orange']

const all = create('antdwc-checkbox', element => {
  element.checked = false
  element.indeterminate = true
  element.append('Check all')
})

const group = create('antdwc-checkbox-group', element => {
  element.options = plainOptions
})

const sync = () => {
  all.checked = list.length === plainOptions.length
  all.indeterminate = list.length > 0 && list.length < plainOptions.length
  group.value = list
}

all.addEventListener('antdwc-update-checked', event => {
  list = event.detail ? plainOptions : []
  sync()
})

group.addEventListener('antdwc-change', event => {
  list = event.detail
  sync()
})

sync()

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(all, create('antdwc-divider'), group)
})`

/** Check all needs both `checked` and `indeterminate`; the group value is the source. */
export const checkAllCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: 'check-all',
  title: '全选',
  description: '组值驱动 Check all 的 checked 与 indeterminate。',
  code,
  render: () => {
    let list = ['Apple', 'Orange']
    const all = create('antdwc-checkbox', (element) => {
      element.checked = false
      element.indeterminate = true
      element.append('Check all')
    })
    const group = create('antdwc-checkbox-group', (element) => {
      element.options = plainOptions
    })
    const sync = () => {
      all.checked = list.length === plainOptions.length
      all.indeterminate = list.length > 0 && list.length < plainOptions.length
      group.value = list
    }
    all.addEventListener('antdwc-update-checked', (event) => {
      const checked = (event as CustomEvent).detail
      list = checked ? plainOptions : []
      sync()
    })
    group.addEventListener('antdwc-change', (event) => {
      list = (event as CustomEvent).detail
      sync()
    })
    sync()
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'small'
      element.append(all, create('antdwc-divider'), group)
    })
  },
}
