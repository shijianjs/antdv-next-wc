import type {DemoDefinition} from '../../docs/demo/types'
import {customIcons} from './shared'

const code = `const NS = 'http://www.w3.org/2000/svg'
const node = (tag, attributes = {}) => {
  const element = document.createElementNS(NS, tag)
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
  return element
}

const heart = node('svg', { viewBox: '0 0 1024 1024', width: '1em', height: '1em', fill: 'currentColor' })
const heartTitle = node('title')
heartTitle.textContent = 'heart icon'
heart.append(heartTitle, node('path', {
  d: 'M923 283.6c-13.4-31.1-32.6-58.9-56.9-82.8-24.3-23.8-52.5-42.4-84-55.5-32.5-13.5-66.9-20.3-102.4-20.3-49.3 0-97.4 13.5-139.2 39-10 6.1-19.5 12.8-28.5 20.1-9-7.3-18.5-14-28.5-20.1-41.8-25.5-89.9-39-139.2-39-35.5 0-69.9 6.8-102.4 20.3-31.4 13-59.7 31.7-84 55.5-24.4 23.9-43.5 51.7-56.9 82.8-13.9 32.3-21 66.6-21 101.9 0 33.3 6.8 68 20.3 103.3 11.3 29.5 27.5 60.1 48.2 91 32.8 48.9 77.9 99.9 133.9 151.6 92.8 85.7 184.7 144.9 188.6 147.3l23.7 15.2c10.5 6.7 24 6.7 34.5 0l23.7-15.2c3.9-2.5 95.7-61.6 188.6-147.3 56-51.7 101.1-102.7 133.9-151.6 20.7-30.9 37-61.5 48.2-91 13.5-35.3 20.3-70 20.3-103.3 0.1-35.3-7-69.6-20.9-101.9z',
}))

const smile = node('svg', { viewBox: '0 0 1024 1024', width: '1em', height: '1em', fill: 'none', stroke: 'currentColor', 'stroke-width': '64' })
const smileTitle = node('title')
smileTitle.textContent = 'smile icon'
smile.append(
  smileTitle,
  node('circle', { cx: '512', cy: '512', r: '420' }),
  node('circle', { cx: '352', cy: '416', r: '56', fill: 'currentColor' }),
  node('circle', { cx: '672', cy: '416', r: '56', fill: 'currentColor' }),
  node('path', { d: 'M320 620 Q512 800 704 620' }),
)

return create('div', element => {
  element.className = 'icon-demo-row'
  for (const [name, svg] of [['heart icon', heart], ['smile icon', smile]]) {
    element.append(create('span', glyph => {
      glyph.className = 'icon-demo-glyph icon-demo-custom'
      glyph.setAttribute('role', 'img')
      glyph.setAttribute('aria-label', name)
      glyph.append(svg)
    }))
  }
})`

function render(): HTMLElement {
  return customIcons()
}

export const customIconDemo: DemoDefinition = {
  component: 'icon',
  slug: 'custom',
  title: '自定义图标',
  description: '用 `createElementNS` 直接构造两个 `<svg>`：心形来自上游路径，笑脸由圆与贝塞尔曲线组成；两者都走原生 DOM，不经过 `innerHTML`。',
  code,
  render,
}
