import { create } from '../../dom'

export type ColorPickerElement = HTMLElementTagNameMap['antdwc-color-picker']

export const swatches = {
  blue: ['#e6f4ff', '#bae0ff', '#91caff', '#69b1ff', '#4096ff', '#1677ff', '#0958d9'],
  red: ['#fff1f0', '#ffccc7', '#ffa39e', '#ff7875', '#ff4d4f', '#f5222d', '#cf1322'],
  green: ['#f6ffed', '#d9f7be', '#b7eb8f', '#95de64', '#73d13d', '#52c41a', '#389e0d'],
  cyan: ['#e6fffb', '#b5f5ec', '#87e8de', '#5cdbd3', '#36cfc9', '#13c2c2', '#08979c'],
}

export const presets = [
  {label: 'primary', colors: swatches.blue, key: 'primary'},
  {label: 'red', colors: swatches.red, key: 'red'},
  {label: 'green', colors: swatches.green, key: 'green'},
]

export function colorText(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) {
    return value.map(item => colorText(item)).join(' → ')
  }
  const color = value as {toHexString?: () => string; toRgbString?: () => string}
  return color?.toHexString?.() ?? color?.toRgbString?.() ?? String(value)
}

export function stateLine(text = 'value=#1677FF'): HTMLElement {
  return create('div', (element) => {
    element.className = 'color-picker-demo-state'
    element.textContent = text
  })
}

export function colorPicker(configure?: (element: ColorPickerElement) => void): ColorPickerElement {
  return create('antdwc-color-picker', (element) => {
    element.valueFormat = 'hex'
    configure?.(element)
  })
}

export function syncValue(
  element: ColorPickerElement,
  onChange?: (value: unknown) => void,
): ColorPickerElement {
  element.addEventListener('antdwc-update-value', (event) => {
    const value = (event as CustomEvent).detail
    element.value = value
    onChange?.(value)
  })
  return element
}

export function row(...children: Array<Node | string>): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.gap = 'middle'
    element.align = 'center'
    element.wrap = true
    element.append(...children)
  })
}

export function stack(...children: Array<Node | string>): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.align = 'flex-start'
    element.append(...children)
  })
}
