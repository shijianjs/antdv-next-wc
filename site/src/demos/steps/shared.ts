import type { StepItem } from 'antdv-next/dist/steps/index'

export const stepContent = 'This is a content.'

/** Basic three-step items shared by the display-only demos. */
export function standardItems(): StepItem[] {
  return [
    {title: 'Finished', content: stepContent},
    {title: 'In Progress', content: stepContent, subTitle: 'Left 00:00:08'},
    {title: 'Waiting', content: stepContent},
  ]
}

/** A status line used by the interactive demos to report `current`. */
export function statusLine(text = 'current: 0'): HTMLDivElement {
  const line = document.createElement('div')
  line.className = 'steps-status'
  line.textContent = text
  return line
}
