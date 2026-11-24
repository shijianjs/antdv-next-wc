import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const icons = [
  {name: 'icon-javascript', char: '{ }', color: '#f7df1e'},
  {name: 'icon-java', char: '☕', color: '#b07219'},
  {name: 'icon-shoppingcart', char: '🛒', color: '#52c41a'},
  {name: 'icon-python', char: '🐍', color: '#3776ab'},
]

const code = `const icons = [
  ['icon-javascript', '{ }', '#f7df1e'],
  ['icon-java', '☕', '#b07219'],
  ['icon-shoppingcart', '🛒', '#52c41a'],
  ['icon-python', '🐍', '#3776ab'],
]

return create('div', element => {
  element.className = 'icon-demo-row'
  for (const [name, char, color] of icons) {
    element.append(create('span', glyph => {
      glyph.className = 'icon-demo-glyph icon-demo-iconfont icon-demo-script'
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
        glyph.className = 'icon-demo-glyph icon-demo-iconfont icon-demo-script'
        glyph.setAttribute('role', 'img')
        glyph.setAttribute('aria-label', icon.name)
        glyph.textContent = icon.char
        glyph.style.color = icon.color
      }))
    }
  })
}

export const scriptUrlIconDemo: DemoDefinition = {
  component: 'icon',
  slug: 'scriptUrl',
  title: '使用 iconfont.cn 的多个资源',
  description: '上游按数组顺序合并两个 iconfont 资源并覆盖重名图标；站点不加载远端脚本，用 JavaScript、Java、购物车、Python 四个字形表示合并后的结果。',
  code,
  render,
}
