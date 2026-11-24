import type {DemoDefinition} from '../../docs/demo/types'
import {twoToneRow} from './shared'

const code = `const icons = [
  ['smile', '☺', '#1677ff', '#bae0ff'],
  ['heart', '♥', '#eb2f96', '#ffd6e7'],
  ['check-circle', '✓', '#52c41a', '#d9f7be'],
]

return create('div', element => {
  element.className = 'icon-demo-row'
  for (const [name, char, color, secondary] of icons) {
    element.append(create('span', glyph => {
      glyph.className = 'icon-demo-glyph icon-demo-two-tone'
      glyph.setAttribute('role', 'img')
      glyph.setAttribute('aria-label', name)
      glyph.textContent = char
      glyph.style.setProperty('--icon-two-tone', color)
      glyph.style.setProperty('--icon-two-tone-secondary', secondary)
    }))
  }
})`

function render(): HTMLElement {
  return twoToneRow([
    {name: 'smile', char: '☺', color: '#1677ff', secondary: '#bae0ff'},
    {name: 'heart', char: '♥', color: '#eb2f96', secondary: '#ffd6e7'},
    {name: 'check-circle', char: '✓', color: '#52c41a', secondary: '#d9f7be'},
  ])
}

export const twoToneIconDemo: DemoDefinition = {
  component: 'icon',
  slug: 'two-tone',
  title: '多色图标',
  description: '`twoToneColor` 的两段颜色用渐变裁切到字形上；上游是双路径 SVG，这里保持同样的主色与浅色搭配。',
  code,
  render,
}
