import type {AnchorProps} from 'antdv-next/dist/anchor/index'
import {create} from '../../dom'

export type AnchorItem = NonNullable<AnchorProps['items']>[number]

export interface AnchorDemoOptions {
  container?: HTMLElement
  direction?: AnchorProps['direction']
  replace?: boolean
  targetOffset?: number
  getCurrentAnchor?: AnchorProps['getCurrentAnchor']
  classes?: AnchorProps['classes']
  styles?: AnchorProps['styles']
}

export function makeItems(prefix: string, labels: string[], childrenOf?: number[]): AnchorItem[] {
  return labels.map((label, index) => ({
    key: `${prefix}-${index + 1}`,
    href: `#${prefix}-${index + 1}`,
    title: label,
    ...(childrenOf?.includes(index)
      ? {
          children: [
            {key: `${prefix}-${index + 1}-a`, href: `#${prefix}-${index + 1}`, title: `${label} · Anchor Props`},
            {key: `${prefix}-${index + 1}-b`, href: `#${prefix}-${index + 1}`, title: `${label} · Link Props`},
          ],
        }
      : {}),
  }))
}

export function scrollSections(prefix: string, labels: string[], className = 'anchor-scroll'): HTMLDivElement {
  const scroller = document.createElement('div')
  scroller.className = className
  labels.forEach((label, index) => {
    const section = document.createElement('div')
    section.id = `${prefix}-${index + 1}`
    section.className = 'anchor-section'
    section.dataset.tone = String(index % 3)
    section.textContent = label
    scroller.append(section)
  })
  return scroller
}

export function anchorElement(items: AnchorItem[], options: AnchorDemoOptions = {}): HTMLElement {
  const element = create('antdwc-anchor', anchor => {
    anchor.affix = false
    anchor.items = items
    if (options.direction) anchor.direction = options.direction
    if (options.replace) anchor.replace = true
    if (options.targetOffset !== undefined) anchor.targetOffset = options.targetOffset
    if (options.getCurrentAnchor) anchor.getCurrentAnchor = options.getCurrentAnchor
    if (options.classes) anchor.classes = options.classes
    if (options.styles) anchor.styles = options.styles
    if (options.container) anchor.getContainer = () => options.container as HTMLElement
  })
  return element
}

export function anchorStage(scroller: HTMLElement, anchor: HTMLElement, className = 'anchor-stage'): HTMLDivElement {
  const stage = document.createElement('div')
  stage.className = className
  stage.append(scroller, anchor)
  return stage
}

/** The site uses hash routing; let the anchor scroll, but never rewrite `location.hash`. */
export function keepHashRoute(anchor: HTMLElement): void {
  anchor.addEventListener('antdwc-click', event => {
    const detail = (event as CustomEvent).detail
    const click = Array.isArray(detail) ? detail[0] : detail
    click?.preventDefault?.()
  })
}

export function statusLine(text = ''): HTMLDivElement {
  const line = document.createElement('div')
  line.className = 'anchor-status'
  line.textContent = text
  return line
}

export function anchorDemoStatus(): HTMLDivElement {
  return statusLine('尚未点击；点击锚点会滚动本地滚动容器，并拦截历史写入以免污染站点 hash 路由。')
}
