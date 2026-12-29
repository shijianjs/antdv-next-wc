import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const dataUri =
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg width="64" height="41" viewBox="0 0 64 41" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0 1)" fill="none" fill-rule="evenodd"><ellipse fill="#f5f5f5" cx="32" cy="33" rx="32" ry="7"/><g fill-rule="nonzero" stroke="#d9d9d9"><path d="M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z"/><path d="M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z" fill="#fafafa"/></g></g></svg>')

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
