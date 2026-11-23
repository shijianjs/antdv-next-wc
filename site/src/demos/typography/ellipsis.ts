import type {DemoDefinition} from '../../docs/demo/types'
import {paragraph, stack, text} from './shared'
import './typography-demo.css'

const longText = 'Antdv Next, a design language for background applications, is refined by Ant UED Team. '.repeat(6).trim()

const code = `const longText = ${JSON.stringify(longText)}

const switchElement = create('antdwc-switch', element => {
  element.checked = true
  element.addEventListener('antdwc-update-checked', event => {
    const checked = event.detail?.checked ?? event.detail
    update(checked)
  })
})

const plain = create('antdwc-typography-paragraph', element => {
  element.ellipsis = true
  element.append(longText)
})
const expandable = create('antdwc-typography-paragraph', element => {
  element.ellipsis = {rows: 2, expandable: true, symbol: 'more'}
  element.append(longText)
})
const tooltipText = create('antdwc-typography-text', element => {
  element.ellipsis = {tooltip: 'I am ellipsis now!'}
  element.styles = {root: {width: '200px'}}
  element.append(longText)
})
const codeText = create('antdwc-typography-text', element => {
  element.code = true
  element.ellipsis = {tooltip: 'I am ellipsis now!'}
  element.styles = {root: {width: '200px'}}
  element.append(longText)
})

const update = checked => {
  plain.ellipsis = checked
  expandable.ellipsis = checked ? {rows: 2, expandable: true, symbol: 'more'} : false
  tooltipText.ellipsis = checked ? {tooltip: 'I am ellipsis now!'} : false
  codeText.ellipsis = checked ? {tooltip: 'I am ellipsis now!'} : false
  tooltipText.styles = {root: checked ? {width: '200px'} : {}}
  codeText.styles = {root: checked ? {width: '200px'} : {}}
}

const toolbar = create('div', element => {
  element.className = 'typography-toolbar'
})
toolbar.append(switchElement, create('span', node => {
  node.className = 'typography-label'
  node.append('ellipsis')
}))

const wrap = create('div', element => {
  element.className = 'typography-stack'
})
wrap.append(toolbar, plain, expandable, tooltipText, codeText)

return wrap`

function render(): HTMLElement {
  const toolbar = document.createElement('div')
  toolbar.className = 'typography-toolbar'
  const switchElement = document.createElement('antdwc-switch') as HTMLElement & {checked: boolean}
  switchElement.checked = true
  const label = document.createElement('span')
  label.className = 'typography-label'
  label.textContent = 'ellipsis'

  const plain = paragraph(longText, {ellipsis: true})
  const expandable = paragraph(longText, {ellipsis: {rows: 2, expandable: true, symbol: 'more'}})
  const tooltipText = text(longText, {ellipsis: {tooltip: 'I am ellipsis now!'}, styles: {root: {width: '200px'}}})
  const codeText = text(longText, {code: true, ellipsis: {tooltip: 'I am ellipsis now!'}, styles: {root: {width: '200px'}}})

  switchElement.addEventListener('antdwc-update-checked', event => {
    const detail = (event as CustomEvent<{checked?: boolean} | boolean>).detail
    const checked = typeof detail === 'boolean' ? detail : Boolean(detail?.checked)
    plain.ellipsis = checked
    expandable.ellipsis = checked ? {rows: 2, expandable: true, symbol: 'more'} : false
    tooltipText.ellipsis = checked ? {tooltip: 'I am ellipsis now!'} : false
    codeText.ellipsis = checked ? {tooltip: 'I am ellipsis now!'} : false
    tooltipText.styles = {root: checked ? {width: '200px'} : {}}
    codeText.styles = {root: checked ? {width: '200px'} : {}}
  })

  toolbar.append(switchElement, label)
  return stack([toolbar, plain, expandable, tooltipText, codeText])
}

export const ellipsisTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'ellipsis',
  title: '省略',
  description: 'Switch 控制四条文本：单行省略、两行 `expandable`、宽度 200px 的 tooltip 省略、以及 `code` 形态。',
  code,
  render,
}
