import dayjs, {type Dayjs} from 'dayjs'
import {create} from '../../dom'

/** Create a dayjs value from an ISO-like string. */
export function day(value: string): Dayjs {
  return dayjs(value)
}

/** One-line status text under a demo. */
export function stateLine(text: string): HTMLElement {
  return create('div', (element) => {
    element.className = 'date-picker-demo-state'
    element.textContent = text
  })
}

/** Vertical stack used by most picker demos. */
export function stack(...children: HTMLElement[]): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.align = 'flex-start'
    element.append(...children)
  })
}

/** Horizontal group used for labels and small controls. */
export function row(...children: HTMLElement[]): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.gap = 'small'
    element.align = 'center'
    element.wrap = true
    element.append(...children)
  })
}

/** Normalize a DatePicker change detail for display. */
export function dateText(value: unknown): string {
  if (!value) return 'null'
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(item => dateText(item)).join(' ~ ')
  if (typeof (value as Dayjs).format === 'function') return (value as Dayjs).format('YYYY-MM-DD')
  return String(value)
}

/** Normalize a RangePicker value for display. */
export function rangeText(value: unknown): string {
  if (!value) return 'null'
  if (Array.isArray(value)) {
    return value.map(item => (item ? dateText(item) : 'null')).join(' ~ ')
  }
  return dateText(value)
}
