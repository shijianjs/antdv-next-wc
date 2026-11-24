import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {splitterBox, splitterPanel} from './shared'

const code = `const panel = label => create('antdwc-typography-title', element => {
  element.level = 5
  element.type = 'secondary'
  element.append(label)
})

const styles = {
  root: { height: '300px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
  panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
}

const buckets = {
  1: [
    { defaultSize: 100, min: 100, max: 200 },
    { min: 100, max: 200 },
    { min: '20%' },
  ],
  2: [
    { min: 300 },
    { min: 100, max: 200 },
    { min: 600 },
  ],
}

const stack = create('div', element => { element.className = 'splitter-stack' })
const mount = create('div')
const group = create('antdwc-radio-group', element => {
  element.optionType = 'button'
  element.options = [
    { label: 'Size Bucket 1', value: 1 },
    { label: 'Size Bucket 2', value: 2 },
  ]
  element.value = 1
})

const build = bucket => {
  const panels = ['First', 'Second', 'Third'].map((label, index) => {
    const config = buckets[bucket][index]
    const host = create('div', element => {
      element.defaultSize = config.defaultSize
      element.min = config.min
      element.max = config.max
      element.append(panel(label))
    })
    return host
  })
  const splitter = create('antdwc-splitter', element => {
    element.styles = styles
    element.append(...panels)
  })
  mount.replaceChildren(splitter)
}

group.addEventListener('antdwc-change', event => {
  const value = event.detail.target.value
  group.value = value
  build(value)
})
build(1)
stack.append(group, mount)
return stack`

/** Recreate the Splitter per bucket, mirroring upstream's `:key="sizeBucket"` remount. */
export const sizeMixSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'size-mix',
  title: '尺寸混合',
  description: '像素与百分比混用；切换 Size Bucket 时重建 Splitter，让 defaultSize / min / max 重新生效。',
  code,
  render: () => {
    type Bucket = {defaultSize?: number | string; min: number | string; max?: number | string}
    const buckets: Record<1 | 2, Bucket[]> = {
      1: [
        {defaultSize: 100, min: 100, max: 200},
        {min: 100, max: 200},
        {min: '20%'},
      ],
      2: [
        {min: 300},
        {min: 100, max: 200},
        {min: 600},
      ],
    }
    const styles = splitterBox(300)
    const stack = create('div', (element) => { element.className = 'splitter-stack' })
    const mount = create('div')
    const build = (bucket: 1 | 2) => {
      const panels = ['First', 'Second', 'Third'].map((label, index) => {
        const config = buckets[bucket][index]!
        return splitterPanel(label, {
          defaultSize: config.defaultSize,
          min: config.min,
          max: config.max,
        })
      })
      const splitter = create('antdwc-splitter', (element) => {
        element.styles = styles
        element.append(...panels)
      })
      mount.replaceChildren(splitter)
    }
    const group = create('antdwc-radio-group', (element) => {
      element.optionType = 'button'
      element.options = [
        {label: 'Size Bucket 1', value: 1},
        {label: 'Size Bucket 2', value: 2},
      ]
      element.value = 1
    })
    group.addEventListener('antdwc-change', (event) => {
      const value = (event as CustomEvent).detail.target.value as 1 | 2
      group.value = value
      build(value)
    })
    build(1)
    stack.append(group, mount)
    return stack
  },
}