import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { splitterBox, splitterPanel } from './shared'

const code = `const panel = (label, props = {}) => {
  const title = create('antdwc-typography-title', element => {
    element.level = 5
    element.type = 'secondary'
    element.append(label)
  })
  return create('div', element => {
    Object.assign(element, props)
    element.append(title)
  })
}

const styles = {
  root: { height: '200px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
  panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
}

const first = panel('First')
const second = panel('Second')
const third = panel('Third')
const splitter = create('antdwc-splitter', element => {
  element.styles = styles
  element.append(first, second, third)
})

const mode = { value: 'auto' }
const sync = () => {
  const config = { start: true, end: true, showCollapsibleIcon: mode.value }
  first.collapsible = config
  second.collapsible = config
  third.collapsible = config
  splitter.styles = { ...styles }
}

const group = create('antdwc-radio-group', element => {
  element.options = [
    { label: 'Auto', value: 'auto' },
    { label: 'True', value: true },
    { label: 'False', value: false },
  ]
  element.value = 'auto'
})
group.addEventListener('antdwc-change', event => {
  mode.value = event.detail.target.value
  group.value = mode.value
  sync()
})
sync()

return create('div', element => {
  element.className = 'splitter-stack'
  const row = create('div', element => { element.className = 'splitter-row' })
  const label = create('span', element => {
    element.className = 'splitter-label'
    element.textContent = 'ShowCollapsibleIcon:'
  })
  row.append(label, group)
  element.append(row, splitter)
})`

/** Each panel gets its own collapsible object; changing it requires a fresh styles object. */
export const collapsibleIconSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'collapsibleIcon',
  title: '折叠图标',
  description: 'RadioGroup 切换 auto / true / false，三块面板同步重设 showCollapsibleIcon。',
  code,
  render: () => {
    const styles = splitterBox(200)
    const first = splitterPanel('First')
    const second = splitterPanel('Second')
    const third = splitterPanel('Third')
    const splitter = create('antdwc-splitter', (element) => {
      element.styles = styles
      element.append(first, second, third)
    })
    let mode: 'auto' | boolean = 'auto'
    const sync = () => {
      const config = { start: true, end: true, showCollapsibleIcon: mode }
      first.collapsible = config
      second.collapsible = config
      third.collapsible = config
      splitter.styles = { ...styles }
    }
    const group = create('antdwc-radio-group', (element) => {
      element.options = [
        { label: 'Auto', value: 'auto' },
        { label: 'True', value: true },
        { label: 'False', value: false },
      ]
      element.value = 'auto'
    })
    group.addEventListener('antdwc-change', (event) => {
      mode = (event as CustomEvent).detail.target.value
      group.value = mode
      sync()
    })
    sync()
    return create('div', (element) => {
      element.className = 'splitter-stack'
      const row = create('div', (node) => { node.className = 'splitter-row' })
      const label = create('span', (node) => {
        node.className = 'splitter-label'
        node.textContent = 'ShowCollapsibleIcon:'
      })
      row.append(label, group)
      element.append(row, splitter)
    })
  },
}
