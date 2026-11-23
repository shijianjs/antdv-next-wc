import type {DemoDefinition} from '../../docs/demo/types'
import {paragraph, stack} from './shared'
import './typography-demo.css'

const content = 'Ant Design is a design language for background applications, refined by Ant UED Team. It aims to uniform the user interface specs for internal background projects, lower the unnecessary cost of design differences and implementation and liberate the resources of design and front-end development.'

const code = `let editing = false
const styles = {
  root: {padding: '12px', background: '#fafafa', borderRadius: '6px'},
  actions: {background: '#e6f4ff'},
  action: {background: '#fff'},
  textarea: {background: '#fff'},
}

const paragraphElement = create('antdwc-typography-paragraph', element => {
  element.copyable = true
  element.editable = {editing}
  element.ellipsis = {rows: 2, expandable: true}
  element.styles = {...styles, root: {...styles.root, width: '100%'}}
  element.append(${JSON.stringify(content)})
})

const switchElement = create('antdwc-switch', element => {
  element.checked = editing
  element.addEventListener('antdwc-update-checked', event => {
    const detail = event.detail?.checked ?? event.detail
    editing = Boolean(detail)
    paragraphElement.editable = {editing}
  })
})

const toolbar = create('div', element => {
  element.className = 'typography-toolbar'
})
toolbar.append(switchElement, 'Editing')

const wrap = create('div', element => {
  element.className = 'typography-semantic'
})
wrap.append(toolbar, paragraphElement)
return wrap`

function render(): HTMLElement {
  let editing = false
  const styles = {
    root: {padding: '12px', background: '#fafafa', borderRadius: '6px', width: '100%'},
    actions: {background: '#e6f4ff'},
    action: {background: '#fff'},
    textarea: {background: '#fff'},
  }

  const paragraphElement = paragraph(content, {
    copyable: true,
    editable: {editing},
    ellipsis: {rows: 2, expandable: true},
    styles,
  })

  const switchElement = document.createElement('antdwc-switch') as HTMLElement & {checked: boolean}
  switchElement.checked = false
  switchElement.addEventListener('antdwc-update-checked', event => {
    const detail = (event as CustomEvent<{checked?: boolean} | boolean>).detail
    editing = typeof detail === 'boolean' ? detail : Boolean(detail?.checked)
    paragraphElement.editable = {editing}
  })

  const toolbar = document.createElement('div')
  toolbar.className = 'typography-toolbar'
  const label = document.createElement('span')
  label.className = 'typography-label'
  label.textContent = 'Editing'
  toolbar.append(switchElement, label)
  return stack([toolbar, paragraphElement], 'typography-semantic')
}

export const semanticTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: '_semantic',
  title: '语义样式',
  description: '`styles` 覆盖 `root` / `actions` / `action` / `textarea` 四个语义槽，Switch 切换 `editable.editing`。`classes` 落在 shadow 内，页面 CSS 无法验证，故这里只用 `styles`。',
  code,
  render,
}
