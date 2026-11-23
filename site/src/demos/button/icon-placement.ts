import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './button-demo.css'

const code = `const glyph = () => create('span', element => {
  element.className = 'button-demo-icon button-demo-icon-search'
})
const icon = () => slot('icon', glyph())

const withIcon = (type, label, placement) =>
  create('antdwc-button', button => {
    if (type) button.type = type
    if (placement) button.iconPlacement = placement
    button.append(icon())
    if (label) button.append(label)
  })

const circle = (type, label) => create('antdwc-button', button => {
  button.shape = 'circle'
  if (type) button.type = type
  if (label) button.append(label)
  else button.append(icon())
})

const tooltip = child => create('antdwc-tooltip', element => {
  element.title = 'search'
  element.append(child)
})

const buttons = placement => [
  tooltip(circle('primary')),
  circle('primary', 'A'),
  withIcon('primary', 'Search', placement),
  tooltip(circle()),
  withIcon(undefined, 'Search', placement),
]

const more = placement => [
  tooltip(circle()),
  withIcon('text', 'Search', placement),
  tooltip(circle('dashed')),
  withIcon('dashed', 'Search', placement),
  withIcon(undefined, undefined, placement),
  withIcon('primary', 'Loading', placement),
]

const preview = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'small'
      row.append(...buttons('end'))
    }),
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'small'
      row.append(...more('end'))
    }),
  )
})

const group = create('antdwc-radio-group', element => {
  element.value = 'end'
  element.options = [
    { value: 'start', label: 'start' },
    { value: 'end', label: 'end' },
  ]
})

group.addEventListener('antdwc-change', event => {
  const placement = event.detail.target.value
  for (const row of preview.querySelectorAll('antdwc-flex')) {
    for (const button of row.querySelectorAll('antdwc-button')) {
      button.iconPlacement = placement
    }
  }
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    group,
    create('antdwc-divider', divider => {
      divider.titlePlacement = 'start'
      divider.plain = true
      divider.append('Preview')
    }),
    preview,
  )
})`

/** Radio buttons rewrite `iconPlacement` on every host without rebuilding rows. */
export const iconPlacementButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'icon-placement',
  title: '按钮图标位置',
  description: 'iconPlacement 支持 start / end；RadioGroup 的 update 事件批量改写现有按钮。',
  code,
  render: () => {
    const glyph = () =>
      create('span', (element) => {
        element.className = 'button-demo-icon button-demo-icon-search'
      })
    const icon = () => slot('icon', glyph())
    const withIcon = (
      type: 'primary' | 'text' | 'dashed' | undefined,
      label: string | undefined,
      placement: 'start' | 'end',
    ) =>
      create('antdwc-button', (button) => {
        if (type) button.type = type
        button.iconPlacement = placement
        button.append(icon())
        if (label) button.append(label)
      })
    const circle = (type?: 'primary' | 'dashed', label?: string) =>
      create('antdwc-button', (button) => {
        button.shape = 'circle'
        if (type) button.type = type
        if (label) button.append(label)
        else button.append(icon())
      })
    const tooltip = (child: HTMLElement) =>
      create('antdwc-tooltip', (element) => {
        element.title = 'search'
        element.append(child)
      })
    const buttons = (placement: 'start' | 'end') => [
      tooltip(circle('primary')),
      circle('primary', 'A'),
      withIcon('primary', 'Search', placement),
      tooltip(circle()),
      withIcon(undefined, 'Search', placement),
    ]
    const more = (placement: 'start' | 'end') => [
      tooltip(circle()),
      withIcon('text', 'Search', placement),
      tooltip(circle('dashed')),
      withIcon('dashed', 'Search', placement),
      withIcon(undefined, undefined, placement),
      withIcon('primary', 'Loading', placement),
    ]
    const preview = create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        create('antdwc-flex', (row) => {
          row.wrap = true
          row.gap = 'small'
          row.append(...buttons('end'))
        }),
        create('antdwc-flex', (row) => {
          row.wrap = true
          row.gap = 'small'
          row.append(...more('end'))
        }),
      )
    })
    const group = create('antdwc-radio-group', (element) => {
      element.value = 'end'
      element.options = [
        { value: 'start', label: 'start' },
        { value: 'end', label: 'end' },
      ]
    })
    group.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as {target?: {value?: 'start' | 'end'}} | undefined
      const placement = detail?.target?.value ?? 'end'
      for (const row of preview.querySelectorAll('antdwc-flex')) {
        for (const button of row.querySelectorAll('antdwc-button')) {
          button.iconPlacement = placement
        }
      }
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        group,
        create('antdwc-divider', (element) => {
          element.titlePlacement = 'start'
          element.plain = true
          element.append('Preview')
        }),
        preview,
      )
    })
  },
}
