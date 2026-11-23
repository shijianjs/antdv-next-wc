import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {caption, flex, row, spin} from './shared'
import './spin-demo.css'

const code = `let loading = true
const data = ['Apple', 'Banana']

const innerList = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'spin-list'
})
data.forEach(item => {
  const line = create('antdwc-flex', row => {
    row.align = 'center'
    row.justify = 'space-between'
    row.className = 'spin-list-row'
  })
  const label = document.createElement('span')
  label.textContent = item
  line.append(label, create('antdwc-spin', child => {
    child.size = 'small'
  }))
  innerList.append(line)
})

const outer = create('antdwc-spin', element => {
  element.spinning = loading
  element.append(innerList)
})

const status = document.createElement('span')
status.className = 'spin-caption'
status.textContent = 'Outer loading state:'

const toggle = create('antdwc-switch')
toggle.checked = loading
toggle.addEventListener('antdwc-update-checked', event => {
  loading = Boolean(event.detail)
  outer.spinning = loading
  status.textContent = 'Outer loading state: ' + (loading ? 'on' : 'off')
})

const controls = create('antdwc-flex', element => {
  element.gap = 'small'
  element.align = 'center'
  element.className = 'spin-row'
})
controls.append(status, toggle)

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.className = 'spin-stack'
})
stack.append(outer, controls)
return stack`

function render(): HTMLElement {
  let loading = true
  const innerList = flex(['Apple', 'Banana'].map(item => {
    const line = row([caption(item), spin({size: 'small'})])
    line.className = 'spin-list-row'
    return line
  }), {vertical: true, gap: 'small'}, 'spin-list')
  const outer = spin({spinning: loading}, [innerList])
  const status = caption('Outer loading state:')
  const toggle = create('antdwc-switch', element => {
    element.checked = loading
  })
  toggle.addEventListener('antdwc-update-checked', event => {
    loading = Boolean((event as CustomEvent).detail)
    outer.spinning = loading
    status.textContent = `Outer loading state: ${loading ? 'on' : 'off'}`
  })
  const controls = flex([status, toggle], {gap: 'small', align: 'center'}, 'spin-row')
  return flex([outer, controls], {vertical: true, gap: 'medium'}, 'spin-stack')
}

export const listDebugSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'list-debug',
  title: '嵌套独立 Spin',
  description: '外层包裹型 Spin 的遮罩覆盖列表，内层独立 `antdwc-spin` 各自在自己的宿主里，不会拾取外层居中样式。',
  code,
  render,
}
