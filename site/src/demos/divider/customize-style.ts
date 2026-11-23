import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './divider-demo.css'

const code = `const green = { root: { borderColor: '#7cb305' } }

return create('div', element => {
  element.append(
    create('antdwc-divider', divider => {
      Object.assign(divider, { styles: { root: { borderWidth: '2px', borderColor: '#7cb305' } } })
    }),
    create('antdwc-divider', divider => {
      divider.dashed = true
      Object.assign(divider, { styles: green })
    }),
    create('antdwc-divider', divider => {
      divider.dashed = true
      Object.assign(divider, { styles: green })
      divider.append('Text')
    }),
    create('antdwc-divider', divider => {
      divider.orientation = 'vertical'
      Object.assign(divider, { styles: { root: { height: '60px', borderColor: '#7cb305' } } })
    }),
    create('antdwc-divider', divider => {
      divider.orientation = 'vertical'
      divider.dashed = true
      Object.assign(divider, { styles: { root: { height: '60px', borderColor: '#7cb305' } } })
    }),
    create('div', box => {
      box.className = 'divider-demo-box'
      box.append(
        create('antdwc-divider', divider => {
          divider.titlePlacement = 'left'
          Object.assign(divider, { styles: { root: { background: 'rgba(0,255,0,0.05)' } } })
          divider.append('Text')
        }),
      )
    }),
  )
})`

const green = { root: { borderColor: '#7cb305' } }

export const customizeStyleDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: 'customize-style',
  title: '样式自定义',
  description: 'colors / width / height 都通过 styles 的语义化节点传入，不额外写选择器。',
  code,
  render: () =>
    create('div', element => {
      element.className = 'divider-demo'
      element.append(
        create('antdwc-divider', divider => {
          Object.assign(divider, {
            styles: { root: { borderWidth: '2px', borderColor: '#7cb305' } },
          })
        }),
        create('antdwc-divider', divider => {
          divider.dashed = true
          Object.assign(divider, { styles: green })
        }),
        create('antdwc-divider', divider => {
          divider.dashed = true
          Object.assign(divider, { styles: green })
          divider.append('Text')
        }),
        create('antdwc-divider', divider => {
          divider.orientation = 'vertical'
          Object.assign(divider, {
            styles: { root: { height: '60px', borderColor: '#7cb305' } },
          })
        }),
        create('antdwc-divider', divider => {
          divider.orientation = 'vertical'
          divider.dashed = true
          Object.assign(divider, {
            styles: { root: { height: '60px', borderColor: '#7cb305' } },
          })
        }),
        create('div', box => {
          box.className = 'divider-demo-box'
          box.append(
            create('antdwc-divider', divider => {
              divider.titlePlacement = 'left'
              Object.assign(divider, {
                styles: { root: { background: 'rgba(0,255,0,0.05)' } },
              })
              divider.append('Text')
            }),
          )
        }),
      )
    }),
}
