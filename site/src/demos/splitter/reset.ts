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

const defaults = ['30%', '40%', '30%']
let sizes = [...defaults]

const styles = {
  root: { height: '200px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
  panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
}

const panels = defaults.map((size, index) => panel('Panel ' + (index + 1), { size }))
const status = create('span', element => {
  element.className = 'splitter-status'
  element.textContent = 'Sizes: ' + defaults.join(' / ')
})

const splitter = create('antdwc-splitter', element => {
  element.styles = styles
  element.append(...panels)
})
splitter.onResize = next => {
  sizes = next
  status.textContent = 'Resized: ' + next.map(size => Math.round(size) + '%').join(' / ')
}
splitter.onDraggerDoubleClick = () => {
  sizes = [...defaults]
  panels.forEach((item, index) => { item.size = defaults[index] })
  splitter.styles = { ...styles }
  status.textContent = 'Sizes: ' + defaults.join(' / ')
}

return create('div', element => {
  element.className = 'splitter-stack'
  element.append(splitter, status)
})`

/** Double-click is announced through a function prop, then panel sizes are rewritten. */
export const resetSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'reset',
  title: '双击重置',
  description: 'onDraggerDoubleClick 把三块面板恢复为 30% / 40% / 30%，并强制重渲染。',
  code,
  render: () => {
    const defaults = ['30%', '40%', '30%']
    const styles = splitterBox(200)
    const panels = defaults.map((size, index) => splitterPanel(`Panel ${index + 1}`, {size}))
    const status = create('span', (element) => {
      element.className = 'splitter-status'
      element.textContent = `Sizes: ${defaults.join(' / ')}`
    })
    const splitter = create('antdwc-splitter', (element) => {
      element.styles = styles
      element.append(...panels)
    })
    splitter.onResize = (next) => {
      status.textContent = `Resized: ${next.map((size) => `${Math.round(size)}%`).join(' / ')}`
    }
    splitter.onDraggerDoubleClick = () => {
      panels.forEach((item, index) => { item.size = defaults[index] })
      splitter.styles = { ...styles }
      status.textContent = `Sizes: ${defaults.join(' / ')}`
    }
    return create('div', (element) => {
      element.className = 'splitter-stack'
      element.append(splitter, status)
    })
  },
}
