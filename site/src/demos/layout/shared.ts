import {slot} from '../../dom'

export const year = new Date().getFullYear()

export type MenuItem = {key: string; label: string; icon?: string; children?: MenuItem[]}

export type LayoutHost = HTMLElement & {styles?: {root?: Record<string, unknown>}}

export function logo(vertical = false): HTMLDivElement {
  const element = document.createElement('div')
  element.className = vertical ? 'layout-logo-vertical' : 'layout-logo'
  return element
}

export function header(...children: Array<Node | string>): LayoutHost {
  const element = document.createElement('antdwc-layout-header') as LayoutHost
  element.styles = {root: {display: 'flex', alignItems: 'center'}}
  element.append(...children)
  return element
}

export function menu(
  items: MenuItem[],
  options: {theme?: 'light' | 'dark'; mode?: 'inline' | 'horizontal'; selected?: string[]; open?: string[]} = {},
): HTMLElement {
  const element = document.createElement('antdwc-menu') as HTMLElement & {
    theme: 'light' | 'dark'
    mode: 'inline' | 'horizontal'
    items: MenuItem[]
    defaultSelectedKeys?: string[]
    defaultOpenKeys?: string[]
  }
  element.theme = options.theme ?? 'light'
  element.mode = options.mode ?? 'inline'
  element.items = items
  if (options.selected) element.defaultSelectedKeys = options.selected
  if (options.open) element.defaultOpenKeys = options.open
  return element
}

export function breadcrumb(...titles: string[]): HTMLElement {
  const element = document.createElement('antdwc-breadcrumb') as HTMLElement & {items: Array<{title: string}>}
  element.items = titles.map(title => ({title}))
  return element
}

export function block(className: string, ...children: Array<Node | string>): HTMLDivElement {
  const element = document.createElement('div')
  element.className = className
  element.append(...children)
  return element
}

export function footer(text = `Antdv Next ©${year} Created by Ant UED`): LayoutHost {
  const element = document.createElement('antdwc-layout-footer') as LayoutHost
  element.styles = {root: {textAlign: 'center'}}
  element.append(text)
  return element
}

export function layout(children: Node[], styles?: Record<string, unknown>): LayoutHost {
  const element = document.createElement('antdwc-layout') as LayoutHost
  if (styles) element.styles = {root: styles}
  element.append(...children)
  return element
}

export function content(children: Array<Node | string>, styles?: Record<string, unknown>): LayoutHost {
  const element = document.createElement('antdwc-layout-content') as LayoutHost
  if (styles) element.styles = {root: styles}
  element.append(...children)
  return element
}

export function sider(options: {
  width?: number | string
  collapsedWidth?: number | string
  collapsible?: boolean
  collapsed?: boolean
  trigger?: Node | string | null
  breakpoint?: string
  styles?: Record<string, unknown>
}, children: Array<Node | string>): HTMLElement {
  const element = document.createElement('antdwc-layout-sider') as HTMLElement & {
    trigger: unknown
    styles?: {root?: Record<string, unknown>}
    width?: number | string
    collapsedWidth?: number | string
    collapsible?: boolean
    collapsed?: boolean
    breakpoint?: string
  }
  if (options.width !== undefined) element.width = options.width
  if (options.collapsedWidth !== undefined) element.collapsedWidth = options.collapsedWidth
  if (options.collapsible) element.collapsible = true
  if (options.collapsed) element.collapsed = true
  if (options.breakpoint) element.breakpoint = options.breakpoint
  if (options.styles) element.styles = {root: options.styles}
  if (options.trigger === null) element.trigger = null
  else if (options.trigger !== undefined) {
    element.append(slot('trigger', options.trigger))
  }
  element.append(...children)
  return element
}

