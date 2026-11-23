import type {DemoDefinition} from '../../docs/demo/types'
import {badge, row} from './shared'
import './badge-demo.css'

const code = `let show = true
const first = create('antdwc-badge', element => {
  element.count = 11
  element.showZero = true
  element.color = '#faad14'
})
const second = create('antdwc-badge', element => {
  element.count = 25
})
const third = create('antdwc-badge', element => {
  element.count = '★'
})
const fourth = create('antdwc-badge', element => {
  element.count = 109
  element.styles = {root: {backgroundColor: '#52c41a'}}
})

const switchElement = create('antdwc-switch', element => {
  element.checked = true
  element.addEventListener('antdwc-update-checked', event => {
    show = event.detail?.checked ?? event.detail
    first.count = show ? 11 : 0
    second.count = show ? 25 : 0
    third.count = show ? '★' : 0
    fourth.count = show ? 109 : 0
  })
})

const wrap = create('div', element => {
  element.className = 'badge-row'
})
wrap.append(switchElement, first, second, third, fourth)
return wrap`

function render(): HTMLElement {
  const first = badge(null, {count: 11, showZero: true, color: '#faad14'})
  const second = badge(null, {count: 25})
  const third = badge(null, {count: '★'})
  const fourth = badge(null, {count: 109, styles: {root: {backgroundColor: '#52c41a'}}})

  const switchElement = document.createElement('antdwc-switch') as HTMLElement & {checked: boolean}
  switchElement.checked = true
  switchElement.addEventListener('antdwc-update-checked', event => {
    const detail = (event as CustomEvent<{checked?: boolean} | boolean>).detail
    const show = typeof detail === 'boolean' ? detail : Boolean(detail?.checked)
    first.count = show ? 11 : 0
    second.count = show ? 25 : 0
    third.count = show ? '★' : 0
    fourth.count = show ? 109 : 0
  })

  return row([switchElement, first, second, third, fourth])
}

export const noWrapperBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'no-wrapper',
  title: '独立使用',
  description: '无子元素时 Badge 独立显示；Switch 把四个计数在 0 与原值间切换，第四例通过 `styles.root` 改背景。',
  code,
  render,
}
