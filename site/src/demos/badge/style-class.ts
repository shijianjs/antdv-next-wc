import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge, card, ribbon, row, stack} from './shared'
import './badge-demo.css'

const code = `const avatar = () => create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})
const card = title => create('antdwc-card', element => {
  element.title = title
  element.size = 'small'
  element.append('This card has a customized ribbon with semantic classes and styles.')
})

const badgeClasses = {indicator: 'custom-badge-indicator'}
const badgeStyles = {root: {borderRadius: '8px'}}
const ribbonClasses = {root: 'custom-ribbon-root'}
const ribbonStyles = {indicator: {boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}

const badges = create('div', element => {
  element.className = 'badge-row'
})
badges.append(
  create('antdwc-badge', element => {
    element.size = 'small'
    element.count = 5
    element.classes = badgeClasses
    element.styles = badgeStyles
    element.append(avatar())
  }),
  create('antdwc-badge', element => {
    element.count = 5
    element.classes = badgeClasses
    element.styles = badgeStyles
    element.append(avatar())
  }),
)

const ribbons = create('div', element => {
  element.className = 'badge-ribbon-stack'
})
ribbons.append(
  create('antdwc-badge-ribbon', element => {
    element.text = 'Custom Ribbon'
    element.classes = ribbonClasses
    element.styles = ribbonStyles
    element.append(card('Card with custom ribbon'))
  }),
  create('antdwc-badge-ribbon', element => {
    element.text = 'Custom Ribbon'
    element.color = '#696FC7'
    element.classes = ribbonClasses
    element.styles = {content: {fontWeight: 'bold'}, indicator: {boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}
    element.append(card('Card with custom ribbon'))
  }),
)

const wrap = create('div', element => {
  element.className = 'badge-semantic'
})
wrap.append(badges, ribbons)
return wrap`

function render(): HTMLElement {
  const badges = row([
    badge(avatar(), {
      size: 'small',
      count: 5,
      classes: {indicator: 'custom-badge-indicator'},
      styles: {root: {borderRadius: '8px'}},
    }),
    badge(avatar(), {
      count: 5,
      classes: {indicator: 'custom-badge-indicator'},
      styles: {root: {borderRadius: '8px'}},
    }),
  ])

  const ribbons = document.createElement('div')
  ribbons.className = 'badge-ribbon-stack'
  ribbons.append(
    ribbon(card('Card with custom ribbon', 'This card has a customized ribbon with semantic classes and styles.'), {
      text: 'Custom Ribbon',
      classes: {root: 'custom-ribbon-root'},
      styles: {indicator: {boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}},
    }),
    ribbon(card('Card with custom ribbon', 'This card has a customized ribbon with semantic classes and styles.'), {
      text: 'Custom Ribbon',
      color: '#696FC7',
      classes: {root: 'custom-ribbon-root'},
      styles: {content: {fontWeight: 'bold'}, indicator: {boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}},
    }),
  )

  return stack([badges, ribbons], 'badge-semantic')
}

export const styleClassBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'style-class',
  title: '语义样式',
  description: '`classes` 落在 shadow 内、页面 CSS 无法选中，因此视觉变化用 `styles.root` / `styles.indicator` / `styles.content` 表达；`classes` 仅演示属性通路。',
  code,
  render,
}
