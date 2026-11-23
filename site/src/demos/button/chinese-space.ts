import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.autoInsertSpace = false
      button.append('确定')
    }),
    create('antdwc-button', button => {
      button.type = 'primary'
      button.autoInsertSpace = true
      button.append('确定')
    }),
  )
})`

/** `autoInsertSpace` decides whether two Chinese characters get a gap. */
export const chineseSpaceButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'chinese-space',
  title: '移除两个汉字之间的空格',
  description: 'autoInsertSpace=false 保留紧凑的两个汉字，true 时由组件插入间距。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'small'
      element.append(
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.autoInsertSpace = false
          button.append('确定')
        }),
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.autoInsertSpace = true
          button.append('确定')
        }),
      )
    }),
}
