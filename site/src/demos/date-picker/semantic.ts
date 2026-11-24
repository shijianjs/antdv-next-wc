import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine} from './shared'
import './date-picker-demo.css'

const classes = {
  root: 'date-picker-semantic-root',
  prefix: 'date-picker-semantic-prefix',
  input: 'date-picker-semantic-input',
  suffix: 'date-picker-semantic-suffix',
  popup: {
    root: 'date-picker-semantic-popup',
    container: 'date-picker-semantic-container',
    header: 'date-picker-semantic-header',
    body: 'date-picker-semantic-body',
    content: 'date-picker-semantic-content',
    item: 'date-picker-semantic-item',
    footer: 'date-picker-semantic-footer',
  },
}

const styles = {
  root: {border: '1px solid #d6e4ff', borderRadius: '8px'},
  prefix: {color: '#1677ff'},
  input: {fontStyle: 'italic'},
  suffix: {color: '#13c2c2'},
  popup: {
    root: {border: '1px solid #b7eb8f', borderRadius: '8px'},
    container: {background: '#f6ffed'},
    header: {color: '#389e0d'},
    body: {background: '#fffbe6'},
    content: {padding: '4px'},
    item: {color: '#d46b08'},
    footer: {color: '#cf1322'},
  },
}

const code = `const classes = {
  root: 'date-picker-semantic-root',
  prefix: 'date-picker-semantic-prefix',
  input: 'date-picker-semantic-input',
  suffix: 'date-picker-semantic-suffix',
  popup: {
    root: 'date-picker-semantic-popup',
    container: 'date-picker-semantic-container',
    header: 'date-picker-semantic-header',
    body: 'date-picker-semantic-body',
    content: 'date-picker-semantic-content',
    item: 'date-picker-semantic-item',
    footer: 'date-picker-semantic-footer',
  },
}
const styles = {
  root: {border: '1px solid #d6e4ff', borderRadius: '8px'},
  prefix: {color: '#1677ff'},
  input: {fontStyle: 'italic'},
  suffix: {color: '#13c2c2'},
  popup: {
    root: {border: '1px solid #b7eb8f', borderRadius: '8px'},
    container: {background: '#f6ffed'},
    header: {color: '#389e0d'},
    body: {background: '#fffbe6'},
    content: {padding: '4px'},
    item: {color: '#d46b08'},
    footer: {color: '#cf1322'},
  },
}

const frame = create('div', element => { element.className = 'date-picker-demo-semantic' })
const segmented = create('antdwc-segmented', element => {
  element.options = ['Single', 'Multiple']
  element.value = 'Single'
})
const single = create('antdwc-date-picker', element => {
  element.open = true
  element.needConfirm = true
  element.classes = classes
  element.styles = styles
  element.append(slot('prefix', '☺'))
  element.addEventListener('antdwc-update-open', event => { element.open = event.detail })
})
const range = create('antdwc-range-picker', element => {
  element.open = false
  element.needConfirm = true
  element.classes = classes
  element.styles = styles
  element.append(slot('prefix', '☺'))
  element.addEventListener('antdwc-update-open', event => { element.open = event.detail })
})
segmented.addEventListener('antdwc-update-value', event => {
  single.open = event.detail === 'Single'
  range.open = event.detail === 'Multiple'
})
frame.append(segmented, single, range)

return frame`

/** Semantic class names and inline styles across single and range pickers. */
export const semanticDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: '_semantic',
  title: '语义化结构',
  description: '`classes` / `styles` 覆盖 root、prefix、input、suffix 与 popup 的 root/container/header/body/content/item/footer；分段控件切换单框与范围框。',
  code,
  render: () => {
    const frame = create('div', (element) => { element.className = 'date-picker-demo-semantic' })
    const segmented = create('antdwc-segmented', (element) => {
      element.options = ['Single', 'Multiple']
      element.value = 'Single'
    })
    const single = create('antdwc-date-picker', (element) => {
      element.open = true
      element.needConfirm = true
      element.classes = classes as never
      element.styles = styles as never
      element.append(slot('prefix', '☺'))
      element.addEventListener('antdwc-update-open', (event) => {
        element.open = (event as CustomEvent<boolean>).detail
      })
    })
    const range = create('antdwc-range-picker', (element) => {
      element.open = false
      element.needConfirm = true
      element.classes = classes as never
      element.styles = styles as never
      element.append(slot('prefix', '☺'))
      element.addEventListener('antdwc-update-open', (event) => {
        element.open = (event as CustomEvent<boolean>).detail
      })
    })
    segmented.addEventListener('antdwc-update-value', (event) => {
      const value = (event as CustomEvent<'Single' | 'Multiple'>).detail
      single.open = value === 'Single'
      range.open = value === 'Multiple'
    })
    frame.append(segmented, single, range)
    return frame
  },
}
