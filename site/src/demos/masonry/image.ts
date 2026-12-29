import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {unsplashImages} from './shared'

const heights = [140, 210, 170, 230, 150, 190, 260, 160, 220, 180, 240, 150, 200, 170, 250, 190]

const code = `const images = ${JSON.stringify(unsplashImages)}
const heights = ${JSON.stringify(heights)}
const items = images.map((src, index) => ({
  key: 'item-' + index,
  data: src,
  children: '',
  style: {
    height: heights[index] + 'px',
    borderRadius: 8,
    backgroundImage: 'url("' + src + '?w=523&auto=format")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
}))

return create('antdwc-masonry', element => {
  element.columns = 4
  element.gutter = 16
  element.items = items
})`

function render(): HTMLElement {
  const items = unsplashImages.map((src, index) => ({
    key: `item-${index}`,
    data: src,
    children: '',
    style: {
      height: `${heights[index]}px`,
      borderRadius: 8,
      backgroundImage: `url("${src}?w=523&auto=format")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    },
  }))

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
  description: '图片列表直接用上游 Unsplash 样图；每项高度不同，瀑布流按预设尺寸布局。',
  code,
  render,
}
