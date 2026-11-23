import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {box, spin} from './shared'
import './spin-demo.css'

const code = `const classes = {
  root: 'demo-spin-root',
  section: 'demo-spin-section',
  indicator: 'demo-spin-indicator',
  description: 'demo-spin-description',
  container: 'demo-spin-container',
}

const cell = () => {
  const element = document.createElement('div')
  element.className = 'spin-semantic-cell'
  return element
}

const box = () => {
  const element = document.createElement('div')
  element.className = 'spin-box'
  return element
}

const plain = create('antdwc-spin', element => {
  element.percent = 0
  element.classes = classes
})

const withChild = create('antdwc-spin', element => {
  element.percent = 0
  element.description = 'Loading'
  element.classes = classes
  element.append(box())
})

const overlay = create('antdwc-spin', element => {
  element.percent = 0
  element.fullscreen = true
  element.description = 'Loading'
  element.classes = classes
  element.styles = {root: {position: 'absolute', inset: 0}}
})

const first = cell()
first.append(plain)
const second = cell()
second.append(withChild)
const third = cell()
third.append(overlay)

const grid = document.createElement('div')
grid.className = 'spin-semantic-grid'
grid.append(first, second, third)
return grid`

function render(): HTMLElement {
  const classes = {
    root: 'demo-spin-root',
    section: 'demo-spin-section',
    indicator: 'demo-spin-indicator',
    description: 'demo-spin-description',
    container: 'demo-spin-container',
  }
  const cell = () => {
    const element = document.createElement('div')
    element.className = 'spin-semantic-cell'
    return element
  }

  const plain = spin({percent: 0, classes})
  const withChild = spin({percent: 0, description: 'Loading', classes}, [box()])
  const overlay = spin({
    percent: 0,
    fullscreen: true,
    description: 'Loading',
    classes,
    styles: {root: {position: 'absolute', inset: 0}},
  })

  const first = cell()
  first.append(plain)
  const second = cell()
  second.append(withChild)
  const third = cell()
  third.append(overlay)

  const grid = document.createElement('div')
  grid.className = 'spin-semantic-grid'
  grid.append(first, second, third)
  return grid
}

export const semanticSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: '_semantic',
  title: '语义 DOM',
  description: '`classes` 命中 root/section/indicator/description/container 五个语义节点；第三格用 `fullscreen` + 绝对定位限制在卡片内。',
  code,
  render,
}
