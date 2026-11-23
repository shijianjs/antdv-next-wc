import type {DemoDefinition} from '../../docs/demo/types'
import {avatar} from './shared'
import './avatar-demo.css'

const size = {xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100}

const code = `const element = create('antdwc-avatar')
element.size = {xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100}
element.append(slot('icon', '\\u2726'))
return element`

export const responsiveAvatarDemo: DemoDefinition = {
  component: 'avatar',
  slug: 'responsive',
  title: '响应式尺寸',
  description: 'size 传断点对象，头像按当前视口宽度选取 xs…xxl 的尺寸。',
  code,
  render: () => avatar('', {size, icon: '✦'}),
}
