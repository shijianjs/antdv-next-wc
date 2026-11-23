import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const empty = create('antdwc-empty', element => {
  element.description = 'No Data'
  element.styles = {
    root: {
      padding: '24px',
      background: '#fafafa',
      border: '1px dashed #d9d9d9',
      borderRadius: '8px',
    },
    image: { height: '60px' },
    description: { color: '#1677ff' },
  }
})
empty.append(create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Create')
}))
return empty`

/** `classes` land inside the shadow root, so the visual part is carried by
 *  `styles` on root/image/description; page CSS cannot reach the shadow. */
export const styleClassEmptyDemo: DemoDefinition = {
  component: 'empty',
  slug: 'style-class',
  title: '样式与类名',
  description: 'classes 无法跨 shadow，边框和配色改用 styles 的 root/description。',
  code,
  render: () => {
    const empty = create('antdwc-empty', (element) => {
      element.description = 'No Data'
      element.styles = {
        root: {
          padding: '24px',
          background: '#fafafa',
          border: '1px dashed #d9d9d9',
          borderRadius: '8px',
        },
        image: { height: '60px' },
        description: { color: '#1677ff' },
      }
    })
    empty.append(create('antdwc-button', (button) => {
      button.type = 'primary'
      button.append('Create')
    }))
    return empty
  },
}
