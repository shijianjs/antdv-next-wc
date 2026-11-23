import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const classesObject = {
  root: 'demo-divider-root',
  content: 'demo-divider-content',
  rail: 'demo-divider-rail',
}

return create('div', element => {
  element.append(
    create('antdwc-divider', divider => {
      Object.assign(divider, { classes: classesObject })
      divider.append('classes Object')
    }),
    create('antdwc-divider', divider => {
      divider.titlePlacement = 'start'
      Object.assign(divider, {
        classes: info => info?.props?.titlePlacement === 'start'
          ? { root: 'demo-divider-root--start' }
          : { root: 'demo-divider-root--default' },
      })
      divider.append('classes Function')
    }),
    create('antdwc-divider', divider => {
      Object.assign(divider, {
        styles: {
          root: { borderWidth: '2px', borderStyle: 'dashed' },
          content: { fontStyle: 'italic' },
          rail: { opacity: 0.85 },
        },
      })
      divider.append('styles Object')
    }),
    create('antdwc-divider', divider => {
      divider.size = 'small'
      Object.assign(divider, {
        styles: info => info?.props?.size === 'small'
          ? { root: { opacity: 0.6, cursor: 'default' } }
          : { root: { backgroundColor: '#fafafa', borderColor: '#d9d9d9' } },
      })
      divider.append('styles Function')
    }),
  )
})`

export const styleClassDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: 'style-calss',
  title: '自定义语义结构的样式和类',
  description: 'classes 与 styles 都接受对象或函数，函数能读到当前 props。',
  code,
  render: () =>
    create('div', element => {
      element.className = 'divider-demo'
      element.append(
        create('antdwc-divider', divider => {
          Object.assign(divider, {
            classes: {
              root: 'demo-divider-root',
              content: 'demo-divider-content',
              rail: 'demo-divider-rail',
            },
          })
          divider.append('classes Object')
        }),
        create('antdwc-divider', divider => {
          divider.titlePlacement = 'start'
          Object.assign(divider, {
            classes: (info: { props?: { titlePlacement?: string } }) =>
              info?.props?.titlePlacement === 'start'
                ? { root: 'demo-divider-root--start' }
                : { root: 'demo-divider-root--default' },
          })
          divider.append('classes Function')
        }),
        create('antdwc-divider', divider => {
          Object.assign(divider, {
            styles: {
              root: { borderWidth: '2px', borderStyle: 'dashed' },
              content: { fontStyle: 'italic' },
              rail: { opacity: 0.85 },
            },
          })
          divider.append('styles Object')
        }),
        create('antdwc-divider', divider => {
          divider.size = 'small'
          Object.assign(divider, {
            styles: (info: { props?: { size?: string } }) =>
              info?.props?.size === 'small'
                ? { root: { opacity: 0.6, cursor: 'default' } }
                : { root: { backgroundColor: '#fafafa', borderColor: '#d9d9d9' } },
          })
          divider.append('styles Function')
        }),
      )
    }),
}
