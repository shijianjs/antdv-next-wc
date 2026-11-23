import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './affix-demo.css'

const code = `let top = 100
let bottom = 100

const topButton = create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Affix top (100)')
})
const topAffix = create('antdwc-affix')
topAffix.setAttribute('offset-top', String(top))
topAffix.append(topButton)
topButton.addEventListener('click', () => {
  top += 10
  topAffix.offsetTop = top
  topButton.replaceChildren('Affix top (' + top + ')')
})

const bottomButton = create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Affix bottom (100)')
})
const bottomAffix = create('antdwc-affix')
bottomAffix.setAttribute('offset-bottom', String(bottom))
bottomAffix.append(bottomButton)
bottomButton.addEventListener('click', () => {
  bottom += 10
  bottomAffix.offsetBottom = bottom
  bottomButton.replaceChildren('Affix bottom (' + bottom + ')')
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.align = 'flex-start'
  element.append(topAffix, bottomAffix)
})`

function affixButton(mode: 'top' | 'bottom'): HTMLElement {
  let offset = 100
  const button = create('antdwc-button', (element) => {
    element.type = 'primary'
    element.append(`Affix ${mode} (100)`)
  })
  // Attributes are read after the element resolves its props; direct property
  // writes before that hit the native read-only offsetTop/offsetBottom.
  const affix = create('antdwc-affix')
  affix.setAttribute(mode === 'top' ? 'offset-top' : 'offset-bottom', String(offset))
  affix.append(button)
  button.addEventListener('click', () => {
    offset += 10
    affix.setAttribute('data-offset', String(offset))
    // From here on the element owns offsetTop/offsetBottom accessors.
    if (mode === 'top') Object.assign(affix, { offsetTop: offset })
    else Object.assign(affix, { offsetBottom: offset })
    button.replaceChildren(`Affix ${mode} (${offset})`)
  })
  return affix
}

export const basicAffixDemo: DemoDefinition = {
  component: 'affix',
  slug: 'basic',
  title: '基本',
  description: '两个按钮分别固定在距顶 / 距底 100px，点击后偏移加 10。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'large'
    element.align = 'flex-start'
    element.append(affixButton('top'), affixButton('bottom'))
  }),
}
