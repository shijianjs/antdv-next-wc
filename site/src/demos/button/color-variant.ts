import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const variants = ['solid', 'outlined', 'dashed', 'filled', 'text', 'link'] as const

function variantRow(color: 'default' | 'primary' | 'danger'): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.gap = 'small'
    element.wrap = true
    element.append(
      ...variants.map((variant) =>
        create('antdwc-button', (element) => {
          element.color = color
          element.variant = variant
          element.append(variant)
        }),
      ),
    )
  })
}

const code = `const variants = ['solid', 'outlined', 'dashed', 'filled', 'text', 'link']

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  for (const color of ['default', 'primary', 'danger']) {
    element.append(
      create('antdwc-flex', row => {
        row.gap = 'small'
        row.wrap = true
        for (const variant of variants) {
          row.append(
            create('antdwc-button', button => {
              button.color = color
              button.variant = variant
              button.append(variant)
            }),
          )
        }
      }),
    )
  }
})`

/** color + variant are two independent axes, so one loop covers all combinations. */
export const colorVariantDemo: DemoDefinition = {
  component: 'button',
  slug: 'color-variant',
  title: '颜色与变体',
  description: 'color 与 variant 都是普通 attribute；纯 DOM 循环即可生成全部组合。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(variantRow('default'))
      element.append(variantRow('primary'))
      element.append(variantRow('danger'))
    }),
}
