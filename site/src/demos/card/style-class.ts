import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const classes = {root: 'custom-card-root', header: 'custom-card-header', body: 'custom-card-body'}
const objectStyles = {
  root: {width: '300px', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)'},
  title: {fontSize: '16px', fontWeight: 500},
}
const functionStyles = info => info.props.variant === 'outlined' ? {
  root: {width: '300px', borderColor: '#696FC7', boxShadow: '0 2px 8px #A7AAE1', borderRadius: '8px'},
  extra: {color: '#696FC7'},
  title: {fontSize: '16px', fontWeight: 500, color: '#A7AAE1'},
} : {root: {width: '300px'}}
const make = (variant, styles, metaStyles) => {
  const avatar = create('antdwc-avatar', element => {
    element.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=1'
  })
  const meta = create('antdwc-card-meta', element => {
    element.title = variant === 'borderless' ? 'Object Card Meta title' : 'Function Card Meta title'
    element.description = 'This is the description'
    element.styles = metaStyles
    element.append(slot('avatar', avatar))
  })
  const button = create('antdwc-button', element => { element.type = 'link'; element.append('More') })
  const card = create('antdwc-card', element => {
    element.title = variant === 'borderless' ? 'Object Card' : 'Function Card'
    element.variant = variant
    element.classes = classes
    element.styles = styles
    element.actions = ['♥', '↗', '✎']
    element.append(slot('extra', button))
    element.append(meta)
  })
  return card
}
const row = create('div', element => { element.className = 'card-demo-row' })
row.append(make('borderless', objectStyles, {}), make('outlined', functionStyles, {title: {color: '#A7AAE1'}, description: {color: '#A7AAE1'}}))
return row`

export const styleClassCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'style-class',
  title: '自定义样式',
  description: 'classes 落在 shadow 内只做语义标记；视觉由对象 styles 与函数 styles 提供，第二张卡按 variant=outlined 命中紫色边框。',
  code,
  render: () => {
    const classes = {root: 'custom-card-root', header: 'custom-card-header', body: 'custom-card-body'}
    const objectStyles = {
      root: {width: '300px', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)'},
      title: {fontSize: '16px', fontWeight: 500},
    }
    const functionStyles = (info?: {props?: {variant?: string}}) =>
      info?.props?.variant === 'outlined'
        ? {
            root: {width: '300px', borderColor: '#696FC7', boxShadow: '0 2px 8px #A7AAE1', borderRadius: '8px'},
            extra: {color: '#696FC7'},
            title: {fontSize: '16px', fontWeight: 500, color: '#A7AAE1'},
          }
        : {root: {width: '300px'}}
    const make = (variant: 'borderless' | 'outlined', styles: object, metaStyles: object): HTMLElement => {
      const avatar = create('antdwc-avatar', (element) => {
        element.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=1'
      })
      const meta = create('antdwc-card-meta', (element) => {
        element.title = variant === 'borderless' ? 'Object Card Meta title' : 'Function Card Meta title'
        element.description = 'This is the description'
        element.styles = metaStyles
        element.append(slot('avatar', avatar))
      })
      const button = create('antdwc-button', (element) => {
        element.type = 'link'
        element.append('More')
      })
      return create('antdwc-card', (element) => {
        element.title = variant === 'borderless' ? 'Object Card' : 'Function Card'
        element.variant = variant
        element.classes = classes
        element.styles = styles
        element.actions = ['♥', '↗', '✎']
        element.append(slot('extra', button))
        element.append(meta)
      })
    }
    const row = create('div', (element) => {
      element.className = 'card-demo-row'
    })
    row.append(
      make('borderless', objectStyles, {}),
      make('outlined', functionStyles, {title: {color: '#A7AAE1'}, description: {color: '#A7AAE1'}}),
    )
    return row
  },
}
