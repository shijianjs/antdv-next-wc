import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const runes = text => Array.from(text)

const controlled = (value, count) => {
  const input = create('antdwc-input', element => {
    element.value = value
    element.count = count
    element.className = 'input-demo-control'
  })
  input.addEventListener('antdwc-update-value', event => {
    input.value = event.detail
  })
  return input
}

const block = (title, input) =>
  create('antdwc-flex', element => {
    element.vertical = true
    element.gap = 'small'
    element.append(
      create('antdwc-typography-title', heading => {
        heading.level = 5
        heading.append(title)
      }),
      input,
    )
  })

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    block('Exceed Max', controlled('Hello, antdv!', { show: true, max: 10 })),
    block('Exceed Max', controlled('🔥🔥🔥', {
      show: true,
      strategy: text => runes(text).length,
    })),
    block('Exceed Max', controlled('🔥antdv', {
      show: true,
      max: 6,
      strategy: text => runes(text).length,
      exceedFormatter: (text, { max }) => runes(text).slice(0, max).join(''),
    })),
  )
})`

/** `count.strategy` and `count.exceedFormatter` receive the raw text. */
export const advanceCountInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'advance-count',
  title: '定制计数能力',
  description: '用 count.strategy 按码点计数，exceedFormatter 在超限时截断而不是丢字。',
  code,
  render: () => {
    const runes = (text: string) => Array.from(text)
    const controlled = (
      value: string,
      count: {
        show: true
        max?: number
        strategy?: (text: string) => number
        exceedFormatter?: (text: string, info: { max: number }) => string
      },
    ) => {
      const input = create('antdwc-input', (element) => {
        element.value = value
        element.count = count
        element.className = 'input-demo-control'
      })
      input.addEventListener('antdwc-update-value', (event) => {
        input.value = String((event as CustomEvent).detail ?? '')
      })
      return input
    }
    const block = (title: string, input: HTMLElement) =>
      create('antdwc-flex', (element) => {
        element.vertical = true
        element.gap = 'small'
        element.append(
          create('antdwc-typography-title', (heading) => {
            heading.level = 5
            heading.append(title)
          }),
          input,
        )
      })

    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        block('Exceed Max', controlled('Hello, antdv!', { show: true, max: 10 })),
        block(
          'Exceed Max',
          controlled('🔥🔥🔥', {
            show: true,
            strategy: (text) => runes(text).length,
          }),
        ),
        block(
          'Exceed Max',
          controlled('🔥antdv', {
            show: true,
            max: 6,
            strategy: (text) => runes(text).length,
            exceedFormatter: (text, { max }) => runes(text).slice(0, max).join(''),
          }),
        ),
      )
    })
  },
}
