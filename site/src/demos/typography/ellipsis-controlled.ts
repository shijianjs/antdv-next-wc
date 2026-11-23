import type {DemoDefinition} from '../../docs/demo/types'
import {paragraph, stack} from './shared'
import './typography-demo.css'

const content = 'Antdv Next, a design language for background applications, is refined by Ant UED Team.'.repeat(20)

const code = `const content = ${JSON.stringify(content)}
let rows = 2
let expanded = false

const paragraphElement = create('antdwc-typography-paragraph', element => {
  element.copyable = true
  element.ellipsis = {rows, expandable: 'collapsible', expanded}
  element.append(content)
})

const sync = () => {
  paragraphElement.ellipsis = {rows, expandable: 'collapsible', expanded}
}

const switchElement = create('antdwc-switch', element => {
  element.checked = expanded
  element.addEventListener('antdwc-update-checked', event => {
    const detail = event.detail?.checked ?? event.detail
    expanded = Boolean(detail)
    sync()
  })
})

const sliderElement = create('antdwc-slider', element => {
  element.min = 1
  element.max = 20
  element.value = rows
  element.addEventListener('antdwc-update-value', event => {
    const detail = event.detail?.value ?? event.detail
    rows = Number(detail)
    sync()
  })
})

paragraphElement.addEventListener('antdwc-expand', event => {
  expanded = Boolean(event.detail)
  switchElement.checked = expanded
  sync()
})

const toolbar = create('div', element => {
  element.className = 'typography-toolbar'
})
toolbar.append(switchElement, sliderElement)

const wrap = create('div', element => {
  element.className = 'typography-stack'
})
wrap.append(toolbar, paragraphElement)
return wrap`

function render(): HTMLElement {
  let rows = 2
  let expanded = false

  const paragraphElement = paragraph(content, {copyable: true, ellipsis: {rows, expandable: 'collapsible', expanded}})
  const sync = (): void => {
    paragraphElement.ellipsis = {rows, expandable: 'collapsible', expanded}
  }

  const switchElement = document.createElement('antdwc-switch') as HTMLElement & {checked: boolean}
  switchElement.checked = false
  switchElement.addEventListener('antdwc-update-checked', event => {
    const detail = (event as CustomEvent<{checked?: boolean} | boolean>).detail
    expanded = typeof detail === 'boolean' ? detail : Boolean(detail?.checked)
    sync()
  })

  const sliderElement = document.createElement('antdwc-slider') as HTMLElement & {
    min: number
    max: number
    value: number
  }
  sliderElement.min = 1
  sliderElement.max = 20
  sliderElement.value = rows
  sliderElement.addEventListener('antdwc-update-value', event => {
    const detail = (event as CustomEvent<{value?: number} | number>).detail
    rows = Number(typeof detail === 'number' ? detail : detail?.value)
    sync()
  })

  paragraphElement.addEventListener('antdwc-expand', event => {
    expanded = Boolean((event as CustomEvent<boolean>).detail)
    switchElement.checked = expanded
    sync()
  })

  const toolbar = document.createElement('div')
  toolbar.className = 'typography-toolbar'
  toolbar.append(switchElement, sliderElement)
  return stack([toolbar, paragraphElement])
}

export const ellipsisControlledTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'ellipsis-controlled',
  title: '受控省略',
  description: 'Switch 控制 `expanded`，Slider 控制 `rows`（1–20），段落 `ellipsis.expandable="collapsible"`；`antdwc-expand` 会把展开状态写回 Switch。',
  code,
  render,
}
