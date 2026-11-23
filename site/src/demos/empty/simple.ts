import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const dataUri =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 41'%3E%3Crect width='64' height='41' fill='%23f5f5f5' stroke='%23d9d9d9'/%3E%3Cpath d='M8 33h48M18 24l10-8 9 6 9-10' stroke='%23bfbfbf' fill='none'/%3E%3C/svg%3E"

const code = `const image = create('img', element => {
  element.src = ${JSON.stringify(dataUri)}
  element.width = 64
  element.height = 41
  element.alt = ''
})

const empty = create('antdwc-empty', element => {
  element.styles = { image: { height: '40px' } }
})
empty.append(slot('image', image))
return empty`

/** The built-in PRESENTED_IMAGE_SIMPLE is a VNode; WC uses a local SVG data URI
 *  through the `image` slot instead of reaching into the package static. */
export const simpleEmptyDemo: DemoDefinition = {
  component: 'empty',
  slug: 'simple',
  title: '内置图片',
  description: '用 image 插槽放一个本地 SVG 数据 URI，保持小图尺寸。',
  code,
  render: () => {
    const image = create('img', (element) => {
      element.src = dataUri
      element.width = 64
      element.height = 41
      element.alt = ''
    })
    const empty = create('antdwc-empty', (element) => {
      element.styles = { image: { height: '40px' } }
    })
    empty.append(slot('image', image))
    return empty
  },
}
