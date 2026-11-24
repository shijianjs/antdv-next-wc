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

const motion = create('antdwc-switch', element => { element.checked = true })
const horizontal = create('antdwc-splitter', element => {
  element.collapsible = { motion: true }
  element.styles = {
    root: { height: '200px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
    panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  }
  element.append(
    panel('First', { collapsible: true, min: '20%' }),
    panel('Second', { collapsible: true }),
  )
})
const vertical = create('antdwc-splitter', element => {
  element.orientation = 'vertical'
  element.collapsible = { motion: true }
  element.styles = {
    root: { height: '300px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' },
    panel: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  }
  element.append(
    panel('First', { collapsible: true, min: '20%' }),
    panel('Second', { collapsible: true }),
  )
})
motion.addEventListener('antdwc-update-checked', event => {
  const config = { motion: event.detail }
  horizontal.collapsible = config
  vertical.collapsible = config
})

return create('div', element => {
  element.className = 'splitter-stack'
  element.append(motion, horizontal, vertical)
})`

/** `collapsible.motion` gates the collapse animation in both orientations. */
export const collapsibleSplitterDemo: DemoDefinition = {
  component: 'splitter',
  slug: 'collapsible',
  title: '可折叠',
  description: '两个面板都可折叠；开关切换 collapsible.motion，水平与垂直各一组。',
  code,
  render: () => {
    const horizontalStyles = splitterBox(200)
    const verticalStyles = splitterBox(300)
    const motion = create('antdwc-switch', (element) => { element.checked = true })
    const horizontal = create('antdwc-splitter', (element) => {
      element.collapsible = { motion: true }
      element.styles = horizontalStyles
      element.append(
        splitterPanel('First', { collapsible: true, min: '20%' }),
        splitterPanel('Second', { collapsible: true }),
      )
    })
    const vertical = create('antdwc-splitter', (element) => {
      element.orientation = 'vertical'
      element.collapsible = { motion: true }
      element.styles = verticalStyles
      element.append(
        splitterPanel('First', { collapsible: true, min: '20%' }),
        splitterPanel('Second', { collapsible: true }),
      )
    })
    motion.addEventListener('antdwc-update-checked', (event) => {
      const config = { motion: (event as CustomEvent).detail as boolean }
      horizontal.collapsible = config
      vertical.collapsible = config
    })
    return create('div', (element) => {
      element.className = 'splitter-stack'
      element.append(motion, horizontal, vertical)
    })
  },
}
