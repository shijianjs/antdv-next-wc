import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {photo, photoCode} from './shared'

const heights = [140, 210, 170, 230, 150, 190, 260, 160, 220, 180, 240, 150, 200, 170, 250, 190]
const colors = [
  ['#364d79', '#1677ff'],
  ['#1677ff', '#13c2c2'],
  ['#13c2c2', '#52c41a'],
  ['#722ed1', '#eb2f96'],
  ['#fa8c16', '#faad14'],
] as const

const code = `${photoCode}
const heights = [140, 210, 170, 230, 150, 190, 260, 160, 220, 180, 240, 150, 200, 170, 250, 190]
const colors = [['#364d79', '#1677ff'], ['#1677ff', '#13c2c2'], ['#13c2c2', '#52c41a'], ['#722ed1', '#eb2f96'], ['#fa8c16', '#faad14']]
const items = heights.map((height, index) => {
  const pair = colors[index % colors.length]
  return {
    key: 'item-' + index,
    data: height,
    children: '',
    style: {
      height: height + 'px',
      borderRadius: 12,
      backgroundImage: 'url("' + photo(height, pair[0], pair[1], String(index + 1)) + '")',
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
  const items = heights.map((height, index) => {
    const pair = colors[index % colors.length]!
    const [from, to] = pair
    return {
      key: `item-${index}`,
      data: height,
      children: '',
      style: {
        height: `${height}px`,
        borderRadius: 12,
        backgroundImage: `url("${photo(height, from, to, String(index + 1))}")`,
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

export const imageMasonryDemo: DemoDefinition = {
  component: 'masonry',
  slug: 'image',
  title: '图片',
  description: '图片列表用内联 SVG 渐变图，避免外链失效；每项高度不同，瀑布流按真实尺寸重新布局。',
  code,
  render,
}
