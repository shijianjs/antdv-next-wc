import type {DemoDefinition} from '../../docs/demo/types'
import {paragraph, stack} from './shared'
import './typography-demo.css'

const article = `To be, or not to be, that is the question: Whether it is nobler in the mind to suffer. The slings and arrows of outrageous fortune Or to take arms against a sea of troubles, And by opposing end them? To die: to sleep; No more; and by a sleep to say we end The heart-ache and the thousand natural shocks That flesh is heir to, 'tis a consummation Devoutly to be wish'd. To die, to sleep To sleep- perchance to dream: ay, there's the rub!`

const code = `const article = ${JSON.stringify(article)}
let rows = 1

const paragraphElement = create('antdwc-typography-paragraph', element => {
  element.title = article + '--William Shakespeare'
  element.ellipsis = {rows, expandable: true, suffix: '--William Shakespeare'}
  element.append(article)
})

const sliderElement = create('antdwc-slider', element => {
  element.min = 1
  element.max = 10
  element.value = rows
  element.addEventListener('antdwc-update-value', event => {
    const detail = event.detail?.value ?? event.detail
    rows = Number(detail)
    paragraphElement.ellipsis = {rows, expandable: true, suffix: '--William Shakespeare'}
  })
})

const wrap = create('div', element => {
  element.className = 'typography-stack'
})
wrap.append(sliderElement, paragraphElement)
return wrap`

function render(): HTMLElement {
  let rows = 1
  const paragraphElement = paragraph(article, {
    title: `${article}--William Shakespeare`,
    ellipsis: {rows, expandable: true, suffix: '--William Shakespeare'},
  })

  const sliderElement = document.createElement('antdwc-slider') as HTMLElement & {
    min: number
    max: number
    value: number
  }
  sliderElement.min = 1
  sliderElement.max = 10
  sliderElement.value = rows
  sliderElement.addEventListener('antdwc-update-value', event => {
    const detail = (event as CustomEvent<{value?: number} | number>).detail
    rows = Number(typeof detail === 'number' ? detail : detail?.value)
    paragraphElement.ellipsis = {rows, expandable: true, suffix: '--William Shakespeare'}
  })

  return stack([sliderElement, paragraphElement])
}

export const suffixTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'suffix',
  title: '带后缀省略',
  description: 'Slider 控制 `rows`（1–10），段落省略时始终显示 `suffix`；`title` 是普通字符串属性，承载完整文本。',
  code,
  render,
}
