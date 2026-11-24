import {h} from 'vue'
import {create} from '../../dom'

export function stateLine(text: string): HTMLElement {
  return create('div', (element) => {
    element.className = 'tree-select-demo-state'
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

export function leafTitle(text: string): ReturnType<typeof h> {
  return h('b', {style: {color: '#08c'}}, text)
}

export function nodeIcon(): ReturnType<typeof h> {
  return h('span', {class: 'tree-select-demo-icon'}, '▣')
}

export function tallPopup(): {popup: {root: {maxHeight: string; overflow: string}}} {
  return {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
}

export const basicTree = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {value: 'leaf1', title: 'leaf1'},
          {value: 'leaf2', title: 'leaf2'},
          {value: 'leaf3', title: 'leaf3'},
          {value: 'leaf4', title: 'leaf4'},
          {value: 'leaf5', title: 'leaf5'},
          {value: 'leaf11', title: 'leaf11'},
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [{value: 'sss', title: 'sss'}],
      },
    ],
  },
]
