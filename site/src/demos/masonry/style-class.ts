import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const heights = [120, 80, 100, 60, 140, 90, 110, 70]

const code = `const heights = [120, 80, 100, 60, 140, 90, 110, 70]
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

const classes = {
  root: 'custom-masonry-root',
  item: 'custom-masonry-item',
}

const objectStyles = {
  root: {
    borderRadius: '12px',
    padding: '20px',
    height: '260px',
    backgroundColor: 'rgba(250,250,250,0.5)',
  },
  item: {
    transform: 'scale(0.98)',
    transition: 'transform .2s ease',
    border: '1px solid #ccc',
  },
}

const functionStyles = ({props}) => ({
  root: {
    border: '2px solid ' + (typeof props.columns === 'number' && props.columns > 2 ? '#1890ff' : '#52c41a'),
    padding: '20px',
    height: '280px',
    backgroundColor: 'rgba(240,248,255,.6)',
  },
  item: {
    boxShadow: '0 2px 8px rgba(0,0,0,.1)',
    border: '1px solid #1890ff',
  },
})

const first = create('antdwc-masonry', element => {
  element.columns = 4
  element.gutter = 16
  element.items = items
  element.classes = classes
  element.styles = objectStyles
})

const second = create('antdwc-masonry', element => {
  element.columns = 3
  element.gutter = 12
  element.items = items.slice(0, 6)
  element.classes = classes
  element.styles = functionStyles
})

const title = text => create('antdwc-typography-title', element => {
  element.level = 4
  element.append(text)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    title('classes and styles Object'), first,
    create('antdwc-divider'),
    title('classes and styles Function'), second,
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

  const classes = {
    root: 'custom-masonry-root',
    item: 'custom-masonry-item',
  }

  const objectStyles = {
    root: {
      borderRadius: '12px',
      padding: '20px',
      height: '260px',
      backgroundColor: 'rgba(250,250,250,0.5)',
    },
    item: {
      transform: 'scale(0.98)',
      transition: 'transform .2s ease',
      border: '1px solid #ccc',
    },
  }

  const functionStyles = (context: {props: {columns?: unknown}}): Record<string, unknown> => ({
    root: {
      border: `2px solid ${
        typeof context.props.columns === 'number' && context.props.columns > 2 ? '#1890ff' : '#52c41a'
      }`,
      padding: '20px',
      height: '280px',
      backgroundColor: 'rgba(240,248,255,.6)',
    },
    item: {
      boxShadow: '0 2px 8px rgba(0,0,0,.1)',
      border: '1px solid #1890ff',
    },
  })

  const first = create('antdwc-masonry', (element) => {
    element.columns = 4
    element.gutter = 16
    element.items = items
    element.classes = classes
    element.styles = objectStyles
  })

  const second = create('antdwc-masonry', (element) => {
    element.columns = 3
    element.gutter = 12
    element.items = items.slice(0, 6)
    element.classes = classes
    element.styles = functionStyles
  })

  const title = (text: string): HTMLElement =>
    create('antdwc-typography-title', (element) => {
      element.level = 4
      element.append(text)
    })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'medium'
    element.append(
      title('classes and styles Object'),
      first,
      create('antdwc-divider'),
      title('classes and styles Function'),
      second,
    )
  })
}

export const styleClassMasonryDemo: DemoDefinition = {
  component: 'masonry',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '`styles` 对象与函数分别命中 root/item；函数按 `columns>2` 给蓝边。`classes` 仍在 shadow 内，本节视觉全部由 `styles` 承担。',
  code,
  render,
}
