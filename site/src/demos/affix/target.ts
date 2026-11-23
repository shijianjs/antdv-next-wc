import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './affix-demo.css'

const code = `const button = create('antdwc-button', node => {
  node.type = 'primary'
  node.append('Fixed at the top of container')
})

const track = create('div', node => {
  node.className = 'affix-demo-track'
})

const viewport = create('div', node => {
  node.className = 'affix-demo-target'
})

const affix = create('antdwc-affix', node => {
  node.target = () => viewport
})
affix.append(button)

track.append(affix)
viewport.append(track)
return viewport`

export const targetAffixDemo: DemoDefinition = {
  component: 'affix',
  slug: 'target',
  title: '指定滚动容器',
  description: 'target 返回一个 100px 高的滚动容器，Affix 只监听它的滚动。',
  code,
  render: () => {
    const button = create('antdwc-button', (node) => {
      node.type = 'primary'
      node.append('Fixed at the top of container')
    })
    const track = create('div', (node) => {
      node.className = 'affix-demo-track'
    })
    const viewport = create('div', (node) => {
      node.className = 'affix-demo-target'
    })
    const affix = create('antdwc-affix', (node) => {
      node.target = () => viewport
    })
    affix.append(button)
    track.append(affix)
    viewport.append(track)
    return viewport
  },
}
