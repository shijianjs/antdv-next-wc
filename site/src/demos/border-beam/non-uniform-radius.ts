import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {secondary} from './shared'
import './border-beam-demo.css'

const code = `const row = create('div', element => {
  element.className = 'border-radius-row'
  element.append(
    create('antdwc-typography-text', text => {
      text.strong = true
      text.append('12 running jobs')
    }),
    create('antdwc-button', button => {
      button.type = 'primary'
      button.append('View queue')
    }),
  )
})

const card = create('antdwc-card', element => {
  element.title = 'Activity stream'
  element.styles = {
    root: {borderRadius: '20px 20px 0 0', overflow: 'hidden'},
    body: {display: 'flex', flexDirection: 'column', gap: '16px'},
  }
  element.append(
    create('antdwc-typography-text', text => {
      text.type = 'secondary'
      text.append('Use a multi-value border-radius like 20px 20px 0 0 to keep the beam aligned with non-uniform corners.')
    }),
    row,
  )
})

const beam = create('antdwc-border-beam', element => {
  element.outset = 0
  element.append(card)
})

return create('div', element => {
  element.className = 'border-beam-basic'
  element.append(beam)
})`

function render(): HTMLElement {
  const row = create('div', (element) => {
    element.className = 'border-radius-row'
    element.append(
      create('antdwc-typography-text', (text) => {
        text.strong = true
        text.append('12 running jobs')
      }),
      create('antdwc-button', (button) => {
        button.type = 'primary'
        button.append('View queue')
      }),
    )
  })
  const card = create('antdwc-card', (element) => {
    element.title = 'Activity stream'
    element.styles = {
      root: {borderRadius: '20px 20px 0 0', overflow: 'hidden'},
      body: {display: 'flex', flexDirection: 'column', gap: '16px'},
    }
    element.append(
      secondary('Use a multi-value border-radius like 20px 20px 0 0 to keep the beam aligned with non-uniform corners.'),
      row,
    )
  })
  const beam = create('antdwc-border-beam', (element) => {
    element.outset = 0
    element.append(card)
  })
  return create('div', (element) => {
    element.className = 'border-beam-basic'
    element.append(beam)
  })
}

export const nonUniformRadiusBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'non-uniform-radius',
  title: '非规则圆角',
  description: '`outset=0` 让流光贴边；卡片圆角与 overflow 走 `styles.root`。这组圆角与普通卡片不同，正好检验流光是否跟随切口。',
  code,
  render,
}
