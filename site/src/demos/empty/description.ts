import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-empty', element => {
  element.description = false
})`

/** `description={false}` removes the text row while keeping the illustration. */
export const descriptionEmptyDemo: DemoDefinition = {
  component: 'empty',
  slug: 'description',
  title: '隐藏描述',
  description: 'description 传 false，只保留插图。',
  code,
  render: () => create('antdwc-empty', (element) => {
    element.description = false
  }),
}
