import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './button-demo.css'

const code = `const glyph = () => create('span', element => {
  element.className = 'button-demo-icon button-demo-icon-search'
})
const spinner = () => create('span', element => {
  element.className = 'button-demo-spinner'
})

const loadingButton = (props, label) => {
  const button = create('antdwc-button', element => {
    Object.assign(element, props)
    if (label) element.append(label)
  })
  button.addEventListener('antdwc-click', () => {
    button.loading = true
    setTimeout(() => {
      button.loading = false
    }, 1500)
  })
  return button
}

const pending = () => [
  loadingButton({ type: 'primary' }, 'Icon Start'),
  loadingButton({ type: 'primary', iconPlacement: 'end' }, 'Icon End'),
  loadingButton({ type: 'primary', icon: undefined }, 'Icon Replace'),
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'small'
      row.append(
        create('antdwc-button', button => {
          button.type = 'primary'
          button.loading = true
          button.append('Loading')
        }),
        create('antdwc-button', button => {
          button.type = 'primary'
          button.size = 'small'
          button.loading = true
          button.append('Loading')
        }),
        create('antdwc-button', button => {
          button.type = 'primary'
          button.shape = 'circle'
          button.loading = true
          button.append(slot('icon', glyph()))
        }),
        create('antdwc-button', button => {
          button.type = 'primary'
          button.loading = true
          button.append('Loading Icon', slot('loadingIcon', spinner()))
        }),
      )
    }),
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'small'
      row.append(...pending())
    }),
  )
})`

/** `loading` is a prop; the last row proves click → loading → timeout → idle. */
export const loadingButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'loading',
  title: '加载中状态',
  description: 'loading 与 loadingIcon 插槽都由组件渲染；点击后 1.5 秒自动恢复。',
  code,
  render: () => {
    const glyph = () =>
      create('span', (element) => {
        element.className = 'button-demo-icon button-demo-icon-search'
      })
    const spinner = () =>
      create('span', (element) => {
        element.className = 'button-demo-spinner'
      })
    const loadingButton = (
      props: { type?: 'primary'; iconPlacement?: 'end' },
      label?: string,
      icon?: HTMLElement,
    ) => {
      const button = create('antdwc-button', (element) => {
        if (props.type) element.type = props.type
        if (props.iconPlacement) element.iconPlacement = props.iconPlacement
        if (label) element.append(label)
        if (icon) element.append(slot('icon', icon))
      })
      button.addEventListener('antdwc-click', () => {
        button.loading = true
        window.setTimeout(() => {
          button.loading = false
        }, 1500)
      })
      return button
    }
    const pending = () => [
      loadingButton({ type: 'primary' }, 'Icon Start'),
      loadingButton({ type: 'primary', iconPlacement: 'end' }, 'Icon End'),
      loadingButton({ type: 'primary' }, 'Icon Replace', glyph()),
    ]
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-flex', (row) => {
          row.wrap = true
          row.gap = 'small'
          row.append(
            create('antdwc-button', (button) => {
              button.type = 'primary'
              button.loading = true
              button.append('Loading')
            }),
            create('antdwc-button', (button) => {
              button.type = 'primary'
              button.size = 'small'
              button.loading = true
              button.append('Loading')
            }),
            create('antdwc-button', (button) => {
              button.type = 'primary'
              button.shape = 'circle'
              button.loading = true
              button.append(slot('icon', glyph()))
            }),
            create('antdwc-button', (button) => {
              button.type = 'primary'
              button.loading = true
              button.append('Loading Icon', slot('loadingIcon', spinner()))
            }),
          )
        }),
        create('antdwc-flex', (row) => {
          row.wrap = true
          row.gap = 'small'
          row.append(...pending())
        }),
      )
    })
  },
}
