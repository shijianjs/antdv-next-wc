import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const heights = [120, 55, 85, 160, 95, 140, 75, 110, 65, 130, 90, 145, 55, 100, 80]
const items = heights.map((height, index) => ({
  key: 'item-' + index,
  data: height,
  children: String(index + 1),
  style: {
    height: height + 'px',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(0, 0, 0, 0.88)',
    fontSize: 14,
    background: '#fff',
    border: '1px solid #f0f0f0',
  },
}))

return create('antdwc-masonry', element => {
  element.columns = {xs: 1, sm: 2, md: 3, lg: 4}
  element.gutter = {xs: 8, sm: 12, md: 16}
  element.items = items
})`

function render(): HTMLElement {
  const heights = [120, 55, 85, 160, 95, 140, 75, 110, 65, 130, 90, 145, 55, 100, 80]
  const items = heights.map((height, index) => ({
    key: `item-${index}`,
    data: height,
    children: String(index + 1),
    style: {
      height: `${height}px`,
      borderRadius: 8,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'rgba(0, 0, 0, 0.88)',
      fontSize: 14,
      background: '#fff',
      border: '1px solid #f0f0f0',
    },
  }))

  return create('antdwc-masonry', (element) => {
    element.columns = {xs: 1, sm: 2, md: 3, lg: 4}
    element.gutter = {xs: 8, sm: 12, md: 16}
    element.items = items
  })
}

export const responsiveMasonryDemo: DemoDefinition = {
  component: 'masonry',
  slug: 'responsive',
  title: '响应式',
  description: '`columns` / `gutter` 都接受断点对象；当前桌面视口落在 `lg`，应为 4 列 16px 间距。',
  code,
  render,
}
