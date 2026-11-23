import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import './skeleton-demo.css'

const code = `let loading = false

const show = create('antdwc-button', element => {
  element.append('Show Skeleton')
})

const skeleton = create('antdwc-skeleton', element => {
  element.active = true
  element.loading = loading
  const title = create('h4', node => {
    node.className = 'skeleton-copy-title'
    node.append('Antdv Next, a design language')
  })
  const paragraph = create('p', node => {
    node.className = 'skeleton-copy'
    node.append('We supply a series of design principles, practical patterns and high quality design resources (Sketch and Axure), to help people create their product prototypes beautifully and efficiently.')
  })
  element.append(title, paragraph)
})

show.addEventListener('click', () => {
  loading = true
  skeleton.loading = true
  show.disabled = true
  setTimeout(() => {
    loading = false
    skeleton.loading = false
    show.disabled = false
  }, 3000)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(skeleton, show)
})`

function render(): HTMLElement {
  let loading = false

  const show = create('antdwc-button', (element) => {
    element.append('Show Skeleton')
  })

  const skeleton = create('antdwc-skeleton', (element) => {
    element.active = true
    element.loading = loading
    const title = create('h4', (node) => {
      node.className = 'skeleton-copy-title'
      node.append('Antdv Next, a design language')
    })
    const paragraph = create('p', (node) => {
      node.className = 'skeleton-copy'
      node.append(
        'We supply a series of design principles, practical patterns and high quality design resources (Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
      )
    })
    element.append(title, paragraph)
  })

  show.addEventListener('click', () => {
    loading = true
    skeleton.loading = true
    show.disabled = true
    setTimeout(() => {
      loading = false
      skeleton.loading = false
      show.disabled = false
    }, 3000)
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'medium'
    element.append(skeleton, show)
  })
}

export const childrenSkeletonDemo: DemoDefinition = {
  component: 'skeleton',
  slug: 'children',
  title: '包含子组件',
  description: '`loading` 为 false 时渲染默认插槽内容；按钮切到 true，3 秒后自动恢复并解除 disabled。',
  code,
  render,
}
