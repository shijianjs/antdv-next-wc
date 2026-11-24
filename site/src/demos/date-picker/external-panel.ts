import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {dateText, rangeText, stateLine} from './shared'
import './date-picker-demo.css'

const hiddenStyles = {
  root: {
    position: 'absolute',
    insetInlineStart: '0',
    bottom: '-12px',
    opacity: '0',
    pointerEvents: 'none',
  },
}

const code = `const hidden = {
  root: {position: 'absolute', insetInlineStart: '0', bottom: '-12px', opacity: '0', pointerEvents: 'none'},
}

const dateLabel = create('button', element => {
  element.className = 'date-picker-demo-trigger'
  element.textContent = '2026-11-25 ▾'
})
const datePicker = create('antdwc-date-picker', element => {
  element.styles = hidden
  element.addEventListener('antdwc-update-value', event => {
    dateLabel.textContent = (event.detail ? event.detail.format('YYYY-MM-DD') : 'Select date') + ' ▾'
    element.open = false
  })
})
const dateDropdown = create('antdwc-dropdown', element => {
  element.menu = {items: [
    {key: 'today', label: 'Today'},
    {key: 'tomorrow', label: 'Tomorrow'},
    {key: 'custom-date', label: 'Customize'},
  ]}
  element.addEventListener('antdwc-menuClick', event => {
    if (event.detail.key === 'custom-date') {
      datePicker.open = true
    } else {
      dateLabel.textContent = (event.detail.key === 'today' ? '2026-11-25' : '2026-11-26') + ' ▾'
      element.open = false
    }
  })
  element.append(dateLabel)
})

const rangeLabel = create('button', element => {
  element.className = 'date-picker-demo-trigger'
  element.textContent = '2026-11-25 ~ 2026-11-26 ▾'
})
const rangePicker = create('antdwc-range-picker', element => {
  element.styles = hidden
  element.addEventListener('antdwc-change', event => {
    const dates = event.detail[0]
    rangeLabel.textContent = (dates ? dates[0].format('YYYY-MM-DD') + ' ~ ' + dates[1].format('YYYY-MM-DD') : 'Select range') + ' ▾'
    element.open = false
  })
})
const rangeDropdown = create('antdwc-dropdown', element => {
  element.menu = {items: [
    {key: '7', label: '7 days'},
    {key: '30', label: '30 days'},
    {key: 'custom-date', label: 'Customize'},
  ]}
  element.addEventListener('antdwc-menuClick', event => {
    if (event.detail.key === 'custom-date') {
      rangePicker.open = true
    } else {
      rangeLabel.textContent = '2026-11-25 ~ 2026-12-02 ▾'
      element.open = false
    }
  })
  element.append(rangeLabel)
})

return create('div', element => {
  element.className = 'date-picker-demo-shell'
  element.append(dateDropdown, datePicker, rangeDropdown, rangePicker)
})`

/** Dropdown menus open hidden pickers as external panels. */
export const externalPanelDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'external-panel',
  title: '外置面板',
  description: '两个 `antdwc-dropdown` 提供 Today/Tomorrow/7 days/30 days；Customize 打开旁边隐藏的 DatePicker / RangePicker 面板。',
  code,
  render: () => {
    const state = stateLine('')
    const dateLabel = create('button', (element) => {
      element.className = 'date-picker-demo-trigger'
      element.textContent = '2026-11-25 ▾'
    })
    const dateAnchor = create('div', (element) => { element.style.position = 'relative' })
    const datePicker = create('antdwc-date-picker', (element) => {
      element.className = 'date-picker-hidden-panel'
      element.styles = hiddenStyles as never
      element.addEventListener('antdwc-update-value', (event) => {
        const value = (event as CustomEvent).detail
        dateLabel.textContent = `${value ? dateText(value) : 'Select date'} ▾`
        element.open = false
      })
    })
    dateAnchor.append(datePicker)
    const dateDropdown = create('antdwc-dropdown', (element) => {
      element.menu = {items: [
        {key: 'today', label: 'Today'},
        {key: 'tomorrow', label: 'Tomorrow'},
        {key: 'custom-date', label: 'Customize'},
      ]}
      element.addEventListener('antdwc-menuClick', (event) => {
        const key = (event as CustomEvent).detail.key
        if (key === 'custom-date') {
          datePicker.open = true
          return
        }
        dateLabel.textContent = `${key === 'today' ? '2026-11-25' : '2026-11-26'} ▾`
        element.open = false
      })
      element.append(dateLabel)
    })
    const rangeLabel = create('button', (element) => {
      element.className = 'date-picker-demo-trigger'
      element.textContent = '2026-11-25 ~ 2026-11-26 ▾'
    })
    const rangeAnchor = create('div', (element) => { element.style.position = 'relative' })
    const rangePicker = create('antdwc-range-picker', (element) => {
      element.styles = hiddenStyles as never
      element.addEventListener('antdwc-change', (event) => {
        const dates = (event as CustomEvent).detail[0] as unknown
        rangeLabel.textContent = `${rangeText(dates)} ▾`
        element.open = false
      })
    })
    rangeAnchor.append(rangePicker)
    const rangeDropdown = create('antdwc-dropdown', (element) => {
      element.menu = {items: [
        {key: '7', label: '7 days'},
        {key: '30', label: '30 days'},
        {key: 'custom-date', label: 'Customize'},
      ]}
      element.addEventListener('antdwc-menuClick', (event) => {
        const key = (event as CustomEvent).detail.key
        if (key === 'custom-date') {
          rangePicker.open = true
          return
        }
        rangeLabel.textContent = `${key === '7' ? '2026-11-25 ~ 2026-12-02' : '2026-11-25 ~ 2026-12-25'} ▾`
        element.open = false
      })
      element.append(rangeLabel)
    })
    return create('div', (element) => {
      element.className = 'date-picker-demo-shell'
      element.append(dateDropdown, dateAnchor, rangeDropdown, rangeAnchor, state)
    })
  },
}
