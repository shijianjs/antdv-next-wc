import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'
import './time-picker-demo.css'

const code = `const frame = create('div', element => {
  element.className = 'time-picker-demo-semantic'
})

const classes = {
  root: 'time-picker-semantic-root',
  prefix: 'time-picker-semantic-prefix',
  input: 'time-picker-semantic-input',
  suffix: 'time-picker-semantic-suffix',
  popup: {root: 'time-picker-semantic-popup'},
}
const styles = {
  root: {border: '2px solid #1677ff', borderRadius: 8},
  prefix: {color: '#1677ff'},
  input: {fontStyle: 'italic'},
  suffix: {color: '#1677ff'},
  popup: {root: {outline: '2px dashed #1677ff', outlineOffset: '2px'}},
}

const single = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.open = true
  element.classes = classes
  element.styles = styles
  element.append(slot('prefix', 'prefix'))
  element.addEventListener('antdwc-update-open', event => {
    element.open = event.detail
  })
})

const range = create('antdwc-time-range-picker', element => {
  element.defaultValue = [
    window.dayjs().hour(9).minute(30).second(0).millisecond(0),
    window.dayjs().hour(18).minute(0).second(0).millisecond(0),
  ]
  element.open = false
  element.classes = classes
  element.styles = styles
  element.append(slot('prefix', 'prefix'))
  element.addEventListener('antdwc-update-open', event => {
    element.open = event.detail
  })
})

const segmented = create('antdwc-segmented', element => {
  element.options = ['single', 'range']
  element.value = 'single'
})

segmented.addEventListener('antdwc-update-value', event => {
  const mode = event.detail
  single.open = mode === 'single'
  range.open = mode === 'range'
})

frame.append(segmented, single, range)

return frame`

/** `classes` and `styles` around the whole picker DOM. */
export const semanticTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: '_semantic',
  title: '语义化样式',
  description:
    '`classes.root/prefix/input/suffix/popup` 同时标注单选框与范围框；分段控件切换两种形态，两个面板都由 `open` 控制。',
  code,
  render: () => {
    const frame = create('div', (element) => {
      element.className = 'time-picker-demo-semantic'
    })
    const classes = {
      root: 'time-picker-semantic-root',
      prefix: 'time-picker-semantic-prefix',
      input: 'time-picker-semantic-input',
      suffix: 'time-picker-semantic-suffix',
      popup: {root: 'time-picker-semantic-popup'},
    }
    const styles = {
      root: {border: '2px solid #1677ff', borderRadius: 8},
      prefix: {color: '#1677ff'},
      input: {fontStyle: 'italic'},
      suffix: {color: '#1677ff'},
      popup: {root: {outline: '2px dashed #1677ff', outlineOffset: '2px'}},
    }
    const single = create('antdwc-time-picker', (element) => {
      element.defaultValue = timeOf(12, 8, 23)
      element.open = true
      element.classes = classes as never
      element.styles = styles as never
      element.append(slot('prefix', 'prefix'))
      element.addEventListener('antdwc-update-open', (event) => {
        element.open = (event as CustomEvent<boolean>).detail
      })
    })
    const range = create('antdwc-time-range-picker', (element) => {
      element.defaultValue = [timeOf(9, 30), timeOf(18, 0)]
      element.open = false
      element.classes = classes as never
      element.styles = styles as never
      element.append(slot('prefix', 'prefix'))
      element.addEventListener('antdwc-update-open', (event) => {
        element.open = (event as CustomEvent<boolean>).detail
      })
    })
    const segmented = create('antdwc-segmented', (element) => {
      element.options = ['single', 'range']
      element.value = 'single'
    })
    segmented.addEventListener('antdwc-update-value', (event) => {
      const mode = (event as CustomEvent<'single' | 'range'>).detail
      single.open = mode === 'single'
      range.open = mode === 'range'
    })
    frame.append(segmented, single, range)
    return frame
  },
}
