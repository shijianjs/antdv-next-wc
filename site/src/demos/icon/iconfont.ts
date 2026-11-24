import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const icons = [
  {name: 'exit', char: '→', color: '#1677ff'},
  {name: 'facebook', char: 'f', color: '#1877f2'},
  {name: 'twitter', char: 't', color: '#1da1f2'},
]

const code = `const icons = [
  ['exit', '→', '#1677ff'],
  ['facebook', 'f', '#1877f2'],
  ['twitter', 't', '#1da1f2'],
]

return create('div', element => {
  element.className = 'icon-demo-row'
  for (const [name, char, color] of icons) {
    element.append(create('span', glyph => {
      glyph.className = 'icon-demo-glyph icon-demo-iconfont'
      glyph.setAttribute('role', 'img')
      glyph.setAttribute('aria-label', name)
      glyph.textContent = char
      glyph.style.color = color
    }))
  }
})`

function render(): HTMLElement {
  return create('div', (row) => {
    row.className = 'icon-demo-row'
    for (const icon of icons) {
      row.append(create('span', (glyph) => {
        glyph.className = 'icon-demo-glyph icon-demo-iconfont'
        glyph.setAttribute('role', 'img')
        glyph.setAttribute('aria-label', icon.name)
        glyph.textContent = icon.char
        glyph.style.color = icon.color
      }))
    }
  })
}

export const iconfontIconDemo: DemoDefinition = {
  component: 'icon',
  slug: 'iconfont',
  title: '使用 iconfont.cn',
  description: '上游用 `createFromIconfontCN` 拉取远端 iconfont 脚本；站点不加载外部脚本，用退出、Facebook、Twitter 三个字形表示同一组图标。',
  code,
  render,
}
