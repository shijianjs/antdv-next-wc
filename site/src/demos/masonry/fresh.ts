import type {CSSProperties} from 'vue'
import type {MasonryItemType} from 'antdv-next/dist/masonry/MasonryItem'
import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import './masonry-demo.css'

const style = `(height, index) => ({
  height: height + 'px',
  borderRadius: 8,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'rgba(0, 0, 0, 0.88)',
  fontSize: 14,
  cursor: 'pointer',
  transition: 'height .3s',
  background: '#fff',
  border: '1px solid #f0f0f0',
})`

const code = `const heights = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 60, 50, 80]
let items = heights.map((height, index) => ({
  key: 'item-' + index,
  data: height,
  column: index === 4 ? 0 : undefined,
  class: 'masonry-fresh-item masonry-fresh-' + index,
  children: (index + 1) + ' - Click',
  style: {
    height: height + 'px',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(0, 0, 0, 0.88)',
    fontSize: 14,
    cursor: 'pointer',
    transition: 'height .3s',
    background: '#fff',
    border: '1px solid #f0f0f0',
  },
}))

const status = create('div', element => {
  element.className = 'masonry-status'
  element.append('click an item to resize it')
})

const masonry = create('antdwc-masonry', element => {
  element.fresh = true
  element.columns = 4
  element.gutter = 16
  element.items = items
  element.addEventListener('click', event => {
    const target = event.composedPath().find(node =>
      node instanceof HTMLElement && node.classList.contains('ant-masonry-item'))
    if (!target) return
    const index = items.findIndex((item, i) =>
      target.classList.contains('masonry-fresh-' + i))
    if (index < 0) return
    const height = items[index].data === 60 ? 140 : 60
    items = items.map((item, i) => i === index
      ? {...item, data: height, style: {...item.style, height: height + 'px'}}
      : item)
    masonry.items = items
    status.textContent = 'item ' + (index + 1) + ' height ' + height + 'px'
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(masonry, status)
})`

function render(): HTMLElement {
  const heights = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 60, 50, 80]
  let items: MasonryItemType[] = heights.map((height, index) => ({
    key: `item-${index}`,
    data: height,
    column: index === 4 ? 0 : undefined,
    class: `masonry-fresh-item masonry-fresh-${index}`,
    children: `${index + 1} - Click`,
    style: itemStyle(height),
  }))

  const status = create('div', (element) => {
    element.className = 'masonry-status'
    element.append('click an item to resize it')
  })

  const masonry = create('antdwc-masonry', (element) => {
    element.fresh = true
    element.columns = 4
    element.gutter = 16
    element.items = items
    element.addEventListener('click', (event) => {
      const path = (event as MouseEvent).composedPath()
      const target = path.find(
        (node) => node instanceof HTMLElement && node.classList.contains('ant-masonry-item'),
      )
      if (!(target instanceof HTMLElement)) return
      const index = items.findIndex((_, itemIndex) =>
        target.classList.contains(`masonry-fresh-${itemIndex}`),
      )
      if (index < 0) return
      const current = items[index]
      if (!current) return
      const height = (current.data as number) === 60 ? 140 : 60
      items = items.map((item, itemIndex) =>
        itemIndex === index ? {...item, data: height, style: {...(item.style as object), height: `${height}px`}} : item,
      )
      masonry.items = items
      status.textContent = `item ${index + 1} height ${height}px`
    })
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.append(masonry, status)
  })
}

function itemStyle(height: number): CSSProperties {
  return {
    height: `${height}px`,
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(0, 0, 0, 0.88)',
    fontSize: 14,
    cursor: 'pointer',
    transition: 'height .3s',
    background: '#fff',
    border: '1px solid #f0f0f0',
  }
}

export const freshMasonryDemo: DemoDefinition = {
  component: 'masonry',
  slug: 'fresh',
  title: '尺寸监听',
  description: '`fresh` 打开 ResizeObserver；点击卡片改 `style.height`，瀑布流自动重排（点击事件用 composedPath 找 shadow 内的 `.ant-masonry-item`）。',
  code,
  render,
}
