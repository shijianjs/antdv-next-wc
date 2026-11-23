import type {DemoDefinition} from '../../docs/demo/types'
import {caption, checkableTag, row, tag} from './shared'
import './tag-demo.css'

function starIcon(width: string): SVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('width', width)
  svg.setAttribute('height', width)
  svg.setAttribute('fill', 'currentColor')
  svg.setAttribute('aria-hidden', 'true')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', 'M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z')
  svg.append(path)
  return svg
}

const code = `const starIcon = width => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('width', width)
  svg.setAttribute('height', width)
  svg.setAttribute('fill', 'currentColor')
  svg.setAttribute('aria-hidden', 'true')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', 'M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z')
  svg.append(path)
  return svg
}

const tag = (label, options = {}) => {
  const element = create('antdwc-tag')
  if (options.color) element.color = options.color
  if (options.closable !== undefined) element.closable = options.closable
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  element.append(label)
  return element
}

const checkable = (label, checked, icon) => {
  const element = create('antdwc-checkable-tag')
  element.checked = checked
  if (icon !== undefined) element.append(slot('icon', icon))
  element.addEventListener('antdwc-change', event => {
    element.checked = Boolean(event.detail)
  })
  element.append(label)
  return element
}

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'tag-demo-row'
  })
  element.append(...children)
  return element
}

const caption = label => {
  const element = create('div', node => {
    node.className = 'tag-demo-caption'
  })
  element.append(label)
  return element
}

const output = create('div')
output.append(
  caption('Tag with icon'),
  row(
    tag('Twitter', {color: '#55acee', icon: '🐦'}),
    tag('Youtube', {color: '#cd201f', icon: '▶'}),
    tag('Facebook', {color: '#3b5999', icon: '📘'}),
    tag('LinkedIn', {color: '#0077b5', icon: '💼'}),
  ),
  caption('CheckableTag with icon'),
  row(
    checkable('Twitter', true, '🐦'),
    checkable('Youtube', false, '▶'),
    checkable('Facebook', false, '📘'),
    checkable('LinkedIn', false, '💼'),
  ),
  caption('Tag with third-party icon'),
  row(
    tag('Star (em)', {color: '#f50', icon: starIcon('1em')}),
    tag('Star (px)', {color: '#eb2f96', icon: starIcon('16px')}),
    tag('Closable', {closable: true, icon: starIcon('16px')}),
  ),
)

return output`

export const iconTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'icon',
  title: '图标',
  description: 'icon 插槽接受文字、emoji 或裸 SVG；官方图标包未包装，社交图标用文字/emoji 占位。',
  code,
  render: () => {
    const output = document.createElement('div')
    output.append(
      caption('Tag with icon'),
      row(
        tag('Twitter', {color: '#55acee', icon: '🐦'}),
        tag('Youtube', {color: '#cd201f', icon: '▶'}),
        tag('Facebook', {color: '#3b5999', icon: '📘'}),
        tag('LinkedIn', {color: '#0077b5', icon: '💼'}),
      ),
      caption('CheckableTag with icon'),
      row(
        checkableTag('Twitter', {checked: true, icon: '🐦'}),
        checkableTag('Youtube', {checked: false, icon: '▶'}),
        checkableTag('Facebook', {checked: false, icon: '📘'}),
        checkableTag('LinkedIn', {checked: false, icon: '💼'}),
      ),
      caption('Tag with third-party icon'),
      row(
        tag('Star (em)', {color: '#f50', icon: starIcon('1em')}),
        tag('Star (px)', {color: '#eb2f96', icon: starIcon('16px')}),
        tag('Closable', {closable: true, icon: starIcon('16px')}),
      ),
    )
    return output
  },
}
