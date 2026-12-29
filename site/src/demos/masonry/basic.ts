import type {DemoDefinition} from '../../docs/demo/types'
import type {MasonryItemType} from 'antdv-next/dist/masonry/MasonryItem'
import {create} from '../../dom'
import {basicHeights, cardStyle, specialPhoto} from './shared'

const code = `const cardStyle = (height, extra = {}) => ({
  height: height + 'px',
  boxSizing: 'border-box',
  borderRadius: 8,
  padding: 12,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#fff',
  border: '1px solid #f0f0f0',
  color: 'rgba(0, 0, 0, 0.88)',
  fontSize: 14,
  ...extra,
})

const heights = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 60, 50, 80]
const items = heights.map((height, index) => {
  const special = index === 4
  return {
    key: 'item-' + index,
    data: height,
    children: special ? "I'm Special\\nLet's have a meal" : String(index + 1),
    style: special
      ? cardStyle(180, {
          alignItems: 'flex-end',
          padding: 12,
          color: '#fff',
          fontWeight: 600,
          textAlign: 'center',
          whiteSpace: 'pre-line',
          backgroundImage: 'url("${specialPhoto}")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        })
      : cardStyle(height),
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
      style: special
        ? cardStyle(180, {
            alignItems: 'flex-end',
            padding: 12,
            color: '#fff',
            fontWeight: 600,
            textAlign: 'center',
            whiteSpace: 'pre-line',
            backgroundImage: `url("${specialPhoto}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          })
        : cardStyle(height),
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
  description: '`items` 每项用 `style` 做卡片样式、`children` 放文本；第 5 项用上游 Unsplash 封面图做特殊项。',
  code,
  render,
}
