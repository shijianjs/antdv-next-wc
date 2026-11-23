import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, row} from './shared'
import './avatar-demo.css'

const code = `const avatar = (options = {}) => {
  const element = create('antdwc-avatar')
  if (options.size !== undefined) element.size = options.size
  if (options.shape) element.shape = options.shape
  element.append(slot('icon', '\\u{1F464}'))
  return element
}

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'avatar-demo-row'
  })
  element.append(...children)
  return element
}

const sizes = [64, 'large', undefined, 'small', 14]
const output = create('div')
output.append(
  row(...sizes.map(size => avatar({size}))),
  row(...sizes.map(size => avatar({size, shape: 'square'}))),
)
return output`

export const basicAvatarDemo: DemoDefinition = {
  component: 'avatar',
  slug: 'basic',
  title: '基本',
  description: '圆形与方形各五种尺寸：64、large、默认、small、14。',
  code,
  render: () => {
    const sizes: Array<number | 'large' | 'medium' | 'small'> = [64, 'large', 'medium', 'small', 14]
    const output = document.createElement('div')
    output.append(
      row(...sizes.map(size => avatar('', {size, icon: '👤'}))),
      row(...sizes.map(size => avatar('', {size, shape: 'square', icon: '👤'}))),
    )
    return output
  },
}
