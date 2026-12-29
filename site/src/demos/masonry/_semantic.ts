import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const heights = [75, 50, 70, 60, 85, 75, 50]

const code = `const heights = [75, 50, 70, 60, 85, 75, 50]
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

const masonry = create('antdwc-masonry', element => {
  element.columns = 3
  element.gutter = 16
  element.items = items
  element.classes = {
    root: 'demo-masonry-root',
    item: 'demo-masonry-item',
  }
  element.styles = {
    root: {padding: 12, border: '1px dashed #d9d9d9', borderRadius: 8},
    item: {outline: '1px solid rgba(114,46,209,.2)'},
  }
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    masonry,
    'classes 命中 root/item；styles.root 虚线框，styles.item 描边。',
  )
})`

function render(): HTMLElement {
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

  const masonry = create('antdwc-masonry', (element) => {
    element.columns = 3
    element.gutter = 16
    element.items = items
    element.classes = {
      root: 'demo-masonry-root',
      item: 'demo-masonry-item',
    }
    element.styles = {
      root: {padding: 12, border: '1px dashed #d9d9d9', borderRadius: 8},
      item: {outline: '1px solid rgba(114,46,209,.2)'},
    }
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.append(masonry, 'classes 命中 root/item；styles.root 虚线框，styles.item 描边。')
  })
}

export const semanticMasonryDemo: DemoDefinition = {
  component: 'masonry',
  slug: '_semantic',
  title: '语义 DOM',
  description: '`classes` 与 `styles` 命中 root/item；`classes` 在 shadow 内，验收需查 shadowRoot。',
  code,
  render,
}
