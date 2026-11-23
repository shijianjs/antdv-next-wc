export type RowProps = {
  gutter?: number | [number, number] | Record<string, number>
  justify?: 'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly'
  align?: 'top' | 'middle' | 'bottom' | 'stretch'
  wrap?: boolean
}

export type ColProps = {
  span?: number
  offset?: number
  order?: number
  push?: number
  pull?: number
  flex?: number | string
  xs?: number | Record<string, number | string>
  sm?: number | Record<string, number | string>
  md?: number | Record<string, number | string>
  lg?: number | Record<string, number | string>
  xl?: number | Record<string, number | string>
  xxl?: number | Record<string, number | string>
}

export function row(children: HTMLElement[], props: RowProps = {}): HTMLElement {
  const element = document.createElement('antdwc-row') as HTMLElement & RowProps
  Object.assign(element, props)
  element.className = 'grid-row'
  element.append(...children)
  return element
}

export function col(text: string, props: ColProps = {}, className = 'grid-box'): HTMLElement {
  const element = document.createElement('antdwc-col') as HTMLElement & ColProps
  Object.assign(element, props)
  const box = document.createElement('div')
  box.className = className
  box.textContent = text
  element.append(box)
  return element
}

export function divider(text: string): HTMLElement {
  const element = document.createElement('antdwc-divider') as HTMLElement & {titlePlacement: string}
  element.titlePlacement = 'left'
  element.append(text)
  return element
}

export function stack(children: Node[]): HTMLDivElement {
  const element = document.createElement('div')
  element.className = 'grid-stack'
  element.append(...children)
  return element
}
