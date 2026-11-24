import type {DemoDefinition} from '../../docs/demo/types'
import {glyphRow} from './shared'

const code = `const icons = [
  ['home', '⌂'],
  ['setting', '⚙'],
  ['smile', '☺'],
  ['sync', '↻', { spin: true }],
  ['smile rotated', '☺', { rotate: 180 }],
  ['loading', '◌'],
]

return create('div', element => {
  element.className = 'icon-demo-row'
  for (const [name, char, options = {}] of icons) {
    element.append(create('span', glyph => {
      glyph.className = 'icon-demo-glyph' + (options.spin ? ' icon-demo-spin' : '')
      glyph.setAttribute('role', 'img')
      glyph.setAttribute('aria-label', name)
      glyph.textContent = char
      if (options.rotate) glyph.style.transform = \`rotate(\${options.rotate}deg)\`
    }))
  }
})`

function render(): HTMLElement {
  return glyphRow([
    {name: 'home', char: '⌂'},
    {name: 'setting', char: '⚙'},
    {name: 'smile', char: '☺'},
    {name: 'sync', char: '↻', spin: true},
    {name: 'smile rotated', char: '☺', rotate: 180},
    {name: 'loading', char: '◌'},
  ])
}

export const basicIconDemo: DemoDefinition = {
  component: 'icon',
  slug: 'basic',
  title: '基本用法',
  description: '站点不依赖 `@antdv-next/icons`，用字形代替图标；`spin` 与 `rotate` 仍以元素自身样式表达。',
  code,
  render,
}
