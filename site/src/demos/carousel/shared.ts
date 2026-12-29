import {create} from '../../dom'

interface DemoCarousel extends HTMLElement {
  autoplay?: boolean | {dotDuration?: boolean}
  autoplaySpeed?: number
  effect?: 'scrollx' | 'fade'
  dotPlacement?: 'top' | 'bottom' | 'start' | 'end'
  arrows?: boolean
  infinite?: boolean
}

const colors = ['#364d79', '#1677ff', '#13c2c2', '#722ed1']

export const slideCode = `const colors = ['#364d79', '#1677ff', '#13c2c2', '#722ed1']
const slide = index => {
  const image = document.createElement('img')
  image.alt = String(index)
  image.className = 'carousel-demo-slide'
  const color = colors[index - 1] ?? colors[0]
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="160">'
    + '<rect width="360" height="160" fill="' + color + '"/>'
    + '<text x="180" y="96" fill="#fff" font-size="48" font-family="sans-serif" '
    + 'font-weight="600" text-anchor="middle">' + index + '</text></svg>'
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  return image
}`

/** Carousel clones light-DOM children into its shadow root, so page CSS cannot
 * reach an `antdwc-*` host there. An SVG image carries its own color and size. */
export function slide(index: number): HTMLElement {
  const color = colors[index - 1] ?? colors[0]
  const image = document.createElement('img')
  image.alt = String(index)
  image.className = 'carousel-demo-slide'
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="160">`
    + `<rect width="360" height="160" fill="${color}"/>`
    + `<text x="180" y="96" fill="#fff" font-size="48" font-family="sans-serif" `
    + `font-weight="600" text-anchor="middle">${index}</text></svg>`,
  )}`
  return image
}

export function carousel(configure: (element: DemoCarousel) => void = () => undefined): HTMLElement {
  const element = create('antdwc-carousel') as DemoCarousel
  configure(element)
  for (let index = 1; index <= 4; index += 1) element.append(slide(index))
  return element
}
