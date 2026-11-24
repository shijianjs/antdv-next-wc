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

const first = panel('First', { size: '50%', resizable: true })
const second = panel('Second', { size: '50%' })
const status = create('span', element => {
  element.className = 'splitter-status'
  element.textContent = 'Sizes: 50% / 50%'
})

const splitter = create('antdwc-splitter', element => {
  element.styles = styles
  element.append(first, second)
})
const percent = sizes => {
  const total = sizes.reduce((sum, size) => sum + size, 0) || 1
  return sizes.map(size => Math.round(size / total * 100) + '%').join(' / ')
}
splitter.onResize = sizes => {
  first.size = sizes[0]
  second.size = sizes[1]
  splitter.styles = { ...styles }
  status.textContent = 'Resized: ' + percent(sizes)
}

const enabled = create('antdwc-switch', element => { element.checked = true })
enabled.addEventListener('antdwc-update-checked', event => {
  enabled.checked = event.detail
  first.resizable = event.detail
  splitter.styles = { ...styles }
})

const reset = create('antdwc-button', element => { element.append('Reset') })
reset.addEventListener('antdwc-click', () => {
  first.size = '50%'
  second.size = '50%'
  splitter.styles = { ...styles }
  status.textContent = 'Sizes: 50% / 50%'
})

return create('div', element => {
  element.className = 'splitter-stack'
  const controls = create('div', element => {
    element.className = 'splitter-controls'
  })
  controls.append(enabled, reset)
  element.append(splitter, status, controls)
})`

/** `onResize` returns pixels; the callback writes them back to panels and forces a re-render. */
export const controlSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'control',
  title: '受控模式',
  description: 'onResize 返回像素尺寸，回调写回 panel.size；开关切换第一面板 resizable，Reset 恢复 50/50。',
  code,
  render: () => {
    const styles = splitterBox(200)
    const first = splitterPanel('First', { size: '50%', resizable: true })
    const second = splitterPanel('Second', { size: '50%' })
    const status = create('span', (element) => {
      element.className = 'splitter-status'
      element.textContent = 'Sizes: 50% / 50%'
    })
    const splitter = create('antdwc-splitter', (element) => {
      element.styles = styles
      element.append(first, second)
    })
    const percent = (sizes: number[]) => {
      const total = sizes.reduce((sum, size) => sum + size, 0) || 1
      return sizes.map((size) => `${Math.round((size / total) * 100)}%`).join(' / ')
    }
    splitter.onResize = (sizes) => {
      first.size = sizes[0]
      second.size = sizes[1]
      splitter.styles = { ...styles }
      status.textContent = `Resized: ${percent(sizes)}`
    }
    const enabled = create('antdwc-switch', (element) => { element.checked = true })
    enabled.addEventListener('antdwc-update-checked', (event) => {
      enabled.checked = (event as CustomEvent).detail
      first.resizable = (event as CustomEvent).detail
      splitter.styles = { ...styles }
    })
    const reset = create('antdwc-button', (element) => { element.append('Reset') })
    reset.addEventListener('antdwc-click', () => {
      first.size = '50%'
      second.size = '50%'
      splitter.styles = { ...styles }
      status.textContent = 'Sizes: 50% / 50%'
    })
    return create('div', (element) => {
      element.className = 'splitter-stack'
      const controls = create('div', (node) => {
        node.className = 'splitter-controls'
      })
      controls.append(enabled, reset)
      element.append(splitter, status, controls)
    })
  },
}
