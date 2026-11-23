import type {DemoDefinition} from '../../docs/demo/types'
import type {MasonryItemType} from 'antdv-next/dist/masonry/MasonryItem'
import {create} from '../../dom'
import {basicHeights, photo, photoCode} from './shared'

const code = `${photoCode}
const heights = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 60, 50, 80]
const items = heights.map((height, index) => {
  const special = index === 4
  return {
    key: 'item-' + index,
    data: height,
    children: special ? "I'm Special\\nLet's have a meal" : String(index + 1),
    style: {
      height: special ? '180px' : height + 'px',
      boxSizing: 'border-box',
      borderRadius: 8,
      padding: 12,
      display: 'flex',
      alignItems: special ? 'flex-end' : 'center',
      justifyContent: 'center',
      whiteSpace: 'pre-line',
      color: '#fff',
      fontWeight: 600,
      backgroundImage: special
        ? 'url("' + photo(180, '#fa8c16', '#eb2f96', 'Special') + '")'
        : 'linear-gradient(135deg, #364d79, #1677ff)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    },
  }
})

return create('antdwc-masonry', element => {
  element.columns = 4
  element.gutter = 16
  element.items = items
})`

function render(): HTMLElement {
  const items: MasonryItemType[] = basicHeights.map((height, index) => {
    const special = index === 4
    return {
      key: `item-${index}`,
      data: height,
      children: special ? "I'm Special\nLet's have a meal" : String(index + 1),
      style: {
        height: special ? '180px' : `${height}px`,
        boxSizing: 'border-box',
        borderRadius: 8,
        padding: 12,
        display: 'flex',
        alignItems: special ? 'flex-end' : 'center',
        justifyContent: 'center',
        whiteSpace: 'pre-line',
        color: '#fff',
        fontWeight: 600,
        backgroundImage: special
          ? `url("${photo(180, '#fa8c16', '#eb2f96', 'Special')}")`
          : 'linear-gradient(135deg, #364d79, #1677ff)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      },
    }
  })

  return create('antdwc-masonry', (element) => {
    element.columns = 4
    element.gutter = 16
    element.items = items
  })
}

export const basicMasonryDemo: DemoDefinition = {
  component: 'masonry',
  slug: 'basic',
  title: '基本',
  description: '`items` 每项用 `style` 做卡片样式、`children` 放文本；第 5 项用内联 SVG 封面做特殊项（CardMeta 仍未包装）。',
  code,
  render,
}
