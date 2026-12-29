import type {CSSProperties} from 'vue'
import type {MasonryItemType} from 'antdv-next/dist/masonry/MasonryItem'
import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import './masonry-demo.css'

const code = `let nextKey = 12
let items = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150].map((height, index) => ({
  key: index,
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

const status = create('div', element => {
  element.className = 'masonry-status'
  element.append('layoutChange: waiting')
})

const masonry = create('antdwc-masonry', element => {
  element.columns = 4
  element.gutter = 16
  element.items = items
  element.addEventListener('antdwc-layoutChange', event => {
    const columns = event.detail.map(item => item.column)
    status.textContent = 'layoutChange: ' + columns.join(', ')
  })
})

const add = create('antdwc-button', element => {
  element.append('Add Item')
  element.addEventListener('click', () => {
    items = [...items, {
      key: nextKey,
      data: 70 + (nextKey % 3) * 20,
      children: String(items.length + 1),
      style: {
        height: (70 + (nextKey % 3) * 20) + 'px',
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'rgba(0, 0, 0, 0.88)',
        fontSize: 14,
        background: '#fff',
        border: '1px solid #f0f0f0',
      },
    }]
    nextKey += 1
    masonry.items = items
  })
})

const remove = create('antdwc-button', element => {
  element.append('Remove Last')
  element.addEventListener('click', () => {
    if (items.length) items = items.slice(0, -1)
    masonry.items = items
  })
})

const toolbar = create('antdwc-flex', element => {
  element.className = 'masonry-toolbar'
  element.gap = 'small'
  element.append(add, remove)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(masonry, toolbar, status)
})`

function render(): HTMLElement {
  let nextKey = 12
  let items: MasonryItemType[] = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150].map((height, index) => ({
    key: index,
    data: height,
    children: String(index + 1),
    style: itemStyle(height),
  }))

  const status = create('div', (element) => {
    element.className = 'masonry-status'
    element.append('layoutChange: waiting')
  })

  const masonry = create('antdwc-masonry', (element) => {
    element.columns = 4
    element.gutter = 16
    element.items = items
    element.addEventListener('antdwc-layoutChange', (event) => {
      const detail = (event as CustomEvent).detail as Array<{column: number}>
      status.textContent = `layoutChange: ${detail.map((item) => item.column).join(', ')}`
    })
  })

  const add = create('antdwc-button', (element) => {
    element.append('Add Item')
    element.addEventListener('click', () => {
      const height = 70 + (nextKey % 3) * 20
      items = [
        ...items,
        {
          key: nextKey,
          data: height,
          children: String(items.length + 1),
          style: itemStyle(height),
        },
      ]
      nextKey += 1
      masonry.items = items
    })
  })

  const remove = create('antdwc-button', (element) => {
    element.append('Remove Last')
    element.addEventListener('click', () => {
      if (items.length) items = items.slice(0, -1)
      masonry.items = items
    })
  })

  const toolbar = create('antdwc-flex', (element) => {
    element.className = 'masonry-toolbar'
    element.gap = 'small'
    element.append(add, remove)
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.append(masonry, toolbar, status)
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
    background: '#fff',
    border: '1px solid #f0f0f0',
  }
}

export const dynamicMasonryDemo: DemoDefinition = {
  component: 'masonry',
  slug: 'dynamic',
  title: '动态',
  description: '工具条增删 `items` 触发重新布局；`antdwc-layoutChange` 的 detail 是每项的 `{key,column}`，状态行实时展示列号。',
  code,
  render,
}
