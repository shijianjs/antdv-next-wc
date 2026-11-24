import {h} from 'vue'
import type {DemoDefinition} from '../../docs/demo/types'
import {basicSrc, button, frame, image, sunsetSrc} from './shared'
import {create} from '../../dom'
import './image-demo.css'

const nestedCode = `const first = ${JSON.stringify(basicSrc)}
const secondSrc = ${JSON.stringify(sunsetSrc)}

function useOpen(panel) {
  const apply = open => { panel.open = open }
  panel.addEventListener('antdwc-ok', () => apply(false))
  panel.addEventListener('antdwc-cancel', () => apply(false))
  panel.addEventListener('antdwc-update-open', event => apply(Boolean(event.detail)))
  return apply
}

const third = create('antdwc-modal', element => {
  element.title = 'test3'
  element.footer = create('div', footer => {
    const image = create('antdwc-image', element => {
      element.src = first
      element.width = 200
      element.alt = 'svg image'
    })
    const divider = create('antdwc-divider')
    const secondImage = create('antdwc-image', element => {
      element.src = secondSrc
      element.width = 200
      element.alt = 'svg image'
    })
    footer.append(image, divider, secondImage)
  })
})
const openThird = useOpen(third)

const second = create('antdwc-modal', element => {
  element.title = 'test2'
  element.footer = create('antdwc-button', footer => {
    footer.textContent = 'test3'
    footer.addEventListener('click', () => openThird(true))
  })
})
const openSecond = useOpen(second)

const firstPanel = create('antdwc-modal', element => {
  element.title = 'test1'
  element.footer = create('antdwc-button', footer => {
    footer.textContent = 'test2'
    footer.addEventListener('click', () => openSecond(true))
  })
})
const openFirst = useOpen(firstPanel)

const show = create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'showModal'
  element.addEventListener('click', () => openFirst(true))
})

return create('div', element => {
  element.className = 'image-demo'
  element.append(show, firstPanel, second, third)
})`

function renderNested(): HTMLElement {
  const bindOpen = (panel: HTMLElementTagNameMap['antdwc-modal']) => {
    const apply = (open: boolean) => {
      panel.open = open
    }
    panel.addEventListener('antdwc-ok', () => apply(false))
    panel.addEventListener('antdwc-cancel', () => apply(false))
    panel.addEventListener('antdwc-update-open', (event) => apply(Boolean((event as CustomEvent).detail)))
    return apply
  }

  const third = create('antdwc-modal', (host) => {
    host.title = 'test3'
    host.footer = h('div', {}, [
      h('antdwc-image', {src: basicSrc, width: 160, alt: 'svg image'}),
      h('antdwc-divider'),
      h('antdwc-image', {src: sunsetSrc, width: 160, alt: 'svg image'}),
    ])
  })
  const openThird = bindOpen(third)

  const second = create('antdwc-modal', (host) => {
    host.title = 'test2'
    host.footer = h('antdwc-button', {onClick: () => openThird(true)}, 'test3')
  })
  const openSecond = bindOpen(second)

  const firstPanel = create('antdwc-modal', (host) => {
    host.title = 'test1'
    host.footer = h('antdwc-button', {onClick: () => openSecond(true)}, 'test2')
  })
  const openFirst = bindOpen(firstPanel)

  const root = frame()
  root.append(button('showModal', () => openFirst(true)), firstPanel, second, third)
  return root
}

export const nestedImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'nested',
  title: '嵌套',
  description: '三层 Modal 用 `title` 与 `footer` VNode 逐级打开；footer 里的 `antdwc-button` 继续打开下一层，最内层 footer 放两张图与 Divider。',
  code: nestedCode,
  render: renderNested,
}
