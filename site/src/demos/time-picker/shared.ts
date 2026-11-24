import dayjs, {type Dayjs} from 'dayjs'
import {create} from '../../dom'

export function timeOf(hour: number, minute: number, second = 0): Dayjs {
  return dayjs().hour(hour).minute(minute).second(second).millisecond(0)
}

export function stateLine(text: string): HTMLElement {
  return create('div', (element) => {
    element.className = 'time-picker-demo-state'
    element.textContent = text
  })
}

export function button(
  label: string,
  onClick: () => void,
  type: 'default' | 'primary' = 'default',
): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    element.type = type
    element.textContent = label
    element.addEventListener('click', onClick)
  })
}

export function timeText(value: unknown): string {
  if (!value) return 'null'
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(item => timeText(item)).join(' ~ ')
  if (typeof (value as Dayjs).format === 'function') return (value as Dayjs).format('HH:mm:ss')
  return String(value)
}
