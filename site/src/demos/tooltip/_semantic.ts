import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `const classes = {
  root: 'tooltip-semantic-root',
  container: 'tooltip-semantic-container',
  arrow: 'tooltip-semantic-arrow',
}
const styles = {
  root: { zIndex: 20 },
  container: {
    background: '#f6ffed',
    border: '1px solid #b7eb8f',
    borderRadius: '8px',
    color: '#389e0d',
    padding: '8px 12px',
  },
  arrow: { background: '#b7eb8f' },
}
const trigger = create('antdwc-button', element => { element.append('Hover me') })
const tooltip = create('antdwc-tooltip', element => {
  element.open = true
  element.placement = 'top'
  element.autoAdjustOverflow = false
  element.classes = classes
  element.styles = styles
  element.append(slot('title', 'tooltip prompt text'), trigger)
})
const stage = create('div', element => { element.className = 'tooltip-semantic-stage'; element.append(tooltip) })
return stage`

export const semanticTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / container / arrow 三段语义都用 class + styles 标出；气泡常开，箭头随底色一起染色。',
  code,
  render: () => {
    const classes = {
      root: 'tooltip-semantic-root',
      container: 'tooltip-semantic-container',
      arrow: 'tooltip-semantic-arrow',
    }
    const styles = {
      root: {zIndex: 20},
      container: {
        background: '#f6ffed',
        border: '1px solid #b7eb8f',
        borderRadius: '8px',
        color: '#389e0d',
        padding: '8px 12px',
      },
      arrow: {background: '#b7eb8f'},
    }
    const trigger = create('antdwc-button', (element) => { element.append('Hover me') })
    const tooltip = create('antdwc-tooltip', (element) => {
      element.open = true
      element.placement = 'top'
      element.autoAdjustOverflow = false
      element.classes = classes
      element.styles = styles
      element.append(slot('title', 'tooltip prompt text'), trigger)
    })
    const stage = create('div', (element) => {
      element.className = 'tooltip-semantic-stage'
      element.append(tooltip)
    })
    return stage
  },
}
