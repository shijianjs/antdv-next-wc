import { create } from '../../dom'

export const switchStack = (gap: 'small' | 'medium' = 'medium') =>
  create('antdwc-flex', (element) => {
    element.vertical = true
    element.align = 'flex-start'
    element.gap = gap
  })
