import { create, slot } from '../../dom'

/** Editor snippets are JavaScript whose last statement returns one element. */
export function runDemoCode(source: string): HTMLElement {
  const fn = new Function('create', 'slot', `'use strict';\n${source}`)
  const result: unknown = fn(create, slot)
  if (!(result instanceof HTMLElement)) {
    throw new TypeError('demo 代码必须 return 一个 HTMLElement')
  }
  return result
}
