import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const skeleton = create('antdwc-skeleton', element => {
  element.avatar = true
  element.paragraph = {rows: 4}
  element.classes = {
    root: 'demo-skeleton-root',
    header: 'demo-skeleton-header',
    section: 'demo-skeleton-section',
    avatar: 'demo-skeleton-avatar',
    title: 'demo-skeleton-title',
    paragraph: 'demo-skeleton-paragraph',
  }
  element.styles = {
    root: {padding: '12px', border: '1px dashed #d9d9d9', borderRadius: '8px'},
    title: {backgroundColor: 'rgba(22,119,255,.16)'},
    avatar: {border: '1px solid rgba(22,119,255,.4)'},
  }
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    skeleton,
    'classes 命中 root/header/section/avatar/title/paragraph；styles.title 与 styles.avatar 给蓝灰描边。',
  )
})`

function render(): HTMLElement {
  const skeleton = create('antdwc-skeleton', (element) => {
    element.avatar = true
    element.paragraph = {rows: 4}
    element.classes = {
      root: 'demo-skeleton-root',
      header: 'demo-skeleton-header',
      section: 'demo-skeleton-section',
      avatar: 'demo-skeleton-avatar',
      title: 'demo-skeleton-title',
      paragraph: 'demo-skeleton-paragraph',
    }
    element.styles = {
      root: {padding: '12px', border: '1px dashed #d9d9d9', borderRadius: '8px'},
      title: {backgroundColor: 'rgba(22,119,255,.16)'},
      avatar: {border: '1px solid rgba(22,119,255,.4)'},
    }
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.append(
      skeleton,
      'classes 命中 root/header/section/avatar/title/paragraph；styles.title 与 styles.avatar 给蓝灰描边。',
    )
  })
}

export const semanticSkeletonDemo: DemoDefinition = {
  component: 'skeleton',
  slug: '_semantic',
  title: '语义 DOM',
  description: '`classes`/`styles` 覆盖 root/header/section/avatar/title/paragraph；类名在 shadow 内。',
  code,
  render,
}
