import { create } from '../../dom'

export const mentionOptions = [
  {value: 'afc163', label: 'afc163'},
  {value: 'zombieJ', label: 'zombieJ'},
  {value: 'yesmeck', label: 'yesmeck'},
]

export const extendedMentionOptions = [
  {value: 'afc163', label: 'afc163'},
  {value: 'zombieJ', label: 'zombieJ'},
  {value: 'thinkasany', label: 'thinkasany'},
  {value: 'meet-student', label: 'meet-student'},
]

export function stateLine(): HTMLElement {
  return create('div', (element) => {
    element.className = 'mentions-demo-state'
    element.textContent = '尚未触发事件'
  })
}
