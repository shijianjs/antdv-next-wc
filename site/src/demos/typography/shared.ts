import type {LinkProps, ParagraphProps, TextProps, TitleProps} from 'antdv-next/dist/typography/index'
import {create} from '../../dom'

type Content = Node | string | Array<Node | string>

function nodes(content: Content): Array<Node | string> {
  return Array.isArray(content) ? content : [content]
}

function fill(element: HTMLElement, content: Content): void {
  element.append(...nodes(content))
}

export function text(content: Content, props: TextProps = {}): HTMLElement & TextProps {
  return create('antdwc-typography-text', element => {
    Object.assign(element, props)
    fill(element, content)
  })
}

export function title(content: Content, props: TitleProps = {}): HTMLElement & TitleProps {
  return create('antdwc-typography-title', element => {
    Object.assign(element, props)
    fill(element, content)
  })
}

export function paragraph(content: Content, props: ParagraphProps = {}): HTMLElement & ParagraphProps {
  return create('antdwc-typography-paragraph', element => {
    Object.assign(element, props)
    fill(element, content)
  })
}

export function link(content: Content, props: LinkProps = {}): HTMLElement & LinkProps {
  return create('antdwc-typography-link', element => {
    Object.assign(element, props)
    fill(element, content)
  })
}

export function stack(children: Content[], className = 'typography-stack'): HTMLDivElement {
  const element = document.createElement('div')
  element.className = className
  element.append(...children.flatMap(nodes))
  return element
}

export function inlineList(items: Content[]): HTMLUListElement {
  const list = document.createElement('ul')
  for (const item of items) {
    const li = document.createElement('li')
    li.append(...nodes(item))
    list.append(li)
  }
  return list
}
