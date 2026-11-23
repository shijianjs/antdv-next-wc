import type {DemoDefinition} from '../../docs/demo/types'
import './grid-demo.css'

const gutterValues = [8, 16, 24, 32, 40, 48]
const colCountValues = [2, 3, 4, 6, 8, 12]
const marks = Object.fromEntries(gutterValues.map((value, index) => [index, value]))
const colCountMarks = Object.fromEntries(colCountValues.map((value, index) => [index, value]))

const code = `const gutterValues = [8, 16, 24, 32, 40, 48]
const colCountValues = [2, 3, 4, 6, 8, 12]
const marks = Object.fromEntries(gutterValues.map((value, index) => [index, value]))
const colCountMarks = Object.fromEntries(colCountValues.map((value, index) => [index, value]))

let gutterKey = 1
let vGutterKey = 1
let colCountKey = 2

const colSpan = () => 24 / colCountValues[colCountKey]

const makeCol = () => create('antdwc-col', element => {
  element.span = colSpan()
  element.append(create('div', node => {
    node.className = 'grid-playground-box'
    node.append('Column')
  }))
})

const fillRow = (element, count) => {
  element.replaceChildren(...Array.from({length: count}, makeCol))
  element.gutter = [gutterValues[gutterKey], gutterValues[vGutterKey]]
}

const firstRow = create('antdwc-row')
const secondRow = create('antdwc-row')
fillRow(firstRow, colCountValues[colCountKey])
fillRow(secondRow, colCountValues[colCountKey])

const formatGutter = value => gutterValues[value]
const formatVGutter = value => gutterValues[value]
const formatColCount = value => colCountValues[value]

const rowCode = () => {
  const span = colSpan()
  const snippet = Array.from({length: colCountValues[colCountKey]})
    .map(() => '  <a-col :span="' + span + '"><div>Column</div></a-col>')
    .join('\\n')
  return '<a-row :gutter="[' + gutterValues[gutterKey] + ', ' + gutterValues[vGutterKey] + ']">\\n'
    + snippet + '\\n' + snippet + '\\n</a-row>'
}
const codeOne = create('pre', element => {
  element.className = 'grid-code'
  element.append(rowCode())
})
const codeTwo = create('pre', element => {
  element.className = 'grid-code'
  element.append(rowCode())
})

const slider = (sliderMarks, max, value, onChange) => create('antdwc-slider', element => {
  element.min = 0
  element.max = max
  element.step = 1
  element.value = value
  element.marks = sliderMarks
  element.addEventListener('antdwc-update-value', event => {
    const next = Number(event.detail?.value ?? event.detail)
    onChange(next)
  })
})

const gutterSlider = slider(marks, 5, gutterKey, value => {
  gutterKey = value
  fillRow(firstRow, colCountValues[colCountKey])
  fillRow(secondRow, colCountValues[colCountKey])
  codeOne.replaceChildren(rowCode())
  codeTwo.replaceChildren(rowCode())
})
const vGutterSlider = slider(marks, 5, vGutterKey, value => {
  vGutterKey = value
  fillRow(firstRow, colCountValues[colCountKey])
  fillRow(secondRow, colCountValues[colCountKey])
  codeOne.replaceChildren(rowCode())
  codeTwo.replaceChildren(rowCode())
})
const colCountSlider = slider(colCountMarks, 5, colCountKey, value => {
  colCountKey = value
  fillRow(firstRow, colCountValues[colCountKey])
  fillRow(secondRow, colCountValues[colCountKey])
  codeOne.replaceChildren(rowCode())
  codeTwo.replaceChildren(rowCode())
})

const stack = create('div', element => {
  element.className = 'grid-playground'
})
stack.append(
  'Horizontal Gutter (px):',
  gutterSlider,
  'Vertical Gutter (px):',
  vGutterSlider,
  'Column Count:',
  colCountSlider,
  firstRow,
  create('div', element => {
    element.className = 'grid-row-label'
    element.append('Another Row:')
  }),
  secondRow,
  codeOne,
  codeTwo,
)

return stack`

function render(): HTMLElement {
  let gutterKey = 1
  let vGutterKey = 1
  let colCountKey = 2

  const gutterValue = (): number => gutterValues[gutterKey]!
  const vGutterValue = (): number => gutterValues[vGutterKey]!
  const colCount = (): number => colCountValues[colCountKey]!

  const wrap = document.createElement('div')
  wrap.className = 'grid-playground'

  const makeCol = (): HTMLElement => {
    const element = document.createElement('antdwc-col') as HTMLElement & {span: number}
    element.span = 24 / colCount()
    const box = document.createElement('div')
    box.className = 'grid-playground-box'
    box.textContent = 'Column'
    element.append(box)
    return element
  }

  const firstRow = document.createElement('antdwc-row') as HTMLElement & {gutter: [number, number]}
  const secondRow = document.createElement('antdwc-row') as HTMLElement & {gutter: [number, number]}

  const codeOne = document.createElement('pre')
  codeOne.className = 'grid-code'
  const codeTwo = document.createElement('pre')
  codeTwo.className = 'grid-code'

  const rowCode = (): string => {
    const span = 24 / colCount()
    const snippet = Array.from({length: colCount()})
      .map(() => `  <a-col :span="${span}"><div>Column</div></a-col>`)
      .join('\n')
    return `<a-row :gutter="[${gutterValue()}, ${vGutterValue()}]">\n${snippet}\n${snippet}\n</a-row>`
  }

  const fillRow = (element: HTMLElement & {gutter: [number, number]}, count: number): void => {
    element.replaceChildren(...Array.from({length: count}, makeCol))
    element.gutter = [gutterValue(), vGutterValue()]
    codeOne.textContent = rowCode()
    codeTwo.textContent = rowCode()
  }

  const slider = (
    sliderMarks: Record<number, number>,
    max: number,
    value: number,
    onChange: (value: number) => void,
  ): HTMLElement => {
    const element = document.createElement('antdwc-slider') as HTMLElement & {
      min: number
      max: number
      step: number
      value: number
      marks: Record<number, number>
    }
    element.min = 0
    element.max = max
    element.step = 1
    element.value = value
    element.marks = sliderMarks
    element.addEventListener('antdwc-update-value', event => {
      const detail = (event as CustomEvent<{value?: number} | number>).detail
      onChange(Number(typeof detail === 'number' ? detail : detail?.value))
    })
    return element
  }

  fillRow(firstRow, colCount())
  fillRow(secondRow, colCount())

  wrap.append(
    'Horizontal Gutter (px):',
    slider(marks, 5, gutterKey, value => {
      gutterKey = value
      fillRow(firstRow, colCount())
      fillRow(secondRow, colCount())
    }),
    'Vertical Gutter (px):',
    slider(marks, 5, vGutterKey, value => {
      vGutterKey = value
      fillRow(firstRow, colCount())
      fillRow(secondRow, colCount())
    }),
    'Column Count:',
    slider(colCountMarks, 5, colCountKey, value => {
      colCountKey = value
      fillRow(firstRow, colCount())
      fillRow(secondRow, colCount())
    }),
    firstRow,
    Object.assign(document.createElement('div'), {className: 'grid-row-label', textContent: 'Another Row:'}),
    secondRow,
    codeOne,
    codeTwo,
  )

  return wrap
}

export const playgroundGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'playground',
  title: '栅格游乐场',
  description: '三个 Slider 分别控制水平间距、垂直间距与列数（2/3/4/6/8/12），两行与代码文本实时重算。',
  code,
  render,
}
