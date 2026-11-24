import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine, stack} from './shared'
import './date-picker-demo.css'

const code = `const placements = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight']
const group = create('antdwc-radio-group', element => {
  element.value = 'topLeft'
  element.options = placements.map(value => ({value, label: value}))
})
const state = create('div', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'placement: topLeft'
})
const single = create('antdwc-date-picker', picker => { picker.placement = 'topLeft' })
const range = create('antdwc-range-picker', picker => { picker.placement = 'topLeft' })
group.addEventListener('antdwc-change', event => {
  const placement = event.detail.target.value
  single.placement = placement
  range.placement = placement
  state.textContent = 'placement: ' + placement
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(group, single, range, state)
})`

/** Radio group drives popup placement for both pickers. */
export const placementDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'placement',
  title: '弹出位置',
  description: '`antdwc-radio-group` 切换 topLeft / topRight / bottomLeft / bottomRight，单框与范围框同步更新。',
  code,
  render: () => {
    const placements = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const
    const group = create('antdwc-radio-group', (element) => {
      element.value = 'topLeft'
      element.options = placements.map(value => ({value, label: value}))
    })
    const state = stateLine('placement: topLeft')
    const single = create('antdwc-date-picker', (picker) => { picker.placement = 'topLeft' })
    const range = create('antdwc-range-picker', (picker) => { picker.placement = 'topLeft' })
    group.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as {target?: {value?: typeof placements[number]}}
      const placement = detail?.target?.value
      if (!placement) return
      single.placement = placement
      range.placement = placement
      state.textContent = `placement: ${placement}`
    })
    return stack(group, single, range, state)
  },
}
