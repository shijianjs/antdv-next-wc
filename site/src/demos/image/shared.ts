import {create} from '../../dom'

export function imageSrc(label: string, background: string, foreground = '#ffffff'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">
<defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${background}"/><stop offset="1" stop-color="${background}99"/></linearGradient></defs>
<rect width="640" height="420" fill="url(#g)"/>
<circle cx="520" cy="90" r="54" fill="${foreground}" opacity="0.18"/>
<rect x="56" y="250" width="280" height="12" rx="6" fill="${foreground}" opacity="0.35"/>
<rect x="56" y="282" width="180" height="12" rx="6" fill="${foreground}" opacity="0.25"/>
<text x="56" y="180" fill="${foreground}" font-family="sans-serif" font-size="52" font-weight="600">${label}</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const basicSrc = imageSrc('Basic', '#1677ff')
export const sunsetSrc = imageSrc('Sunset', '#fa8c16')
export const forestSrc = imageSrc('Forest', '#52c41a')
export const fallbackSrc = imageSrc('Fallback', '#8c8c8c')
export const placeholderSrc = imageSrc('Blur', '#d9d9d9', '#8c8c8c')
export const previewSrc = imageSrc('Preview HD', '#722ed1')

export function image(configure?: (element: HTMLElementTagNameMap['antdwc-image']) => void): HTMLElementTagNameMap['antdwc-image'] {
  return create('antdwc-image', (host) => {
    configure?.(host)
  })
}

export function group(configure?: (element: HTMLElementTagNameMap['antdwc-image-preview-group']) => void): HTMLElementTagNameMap['antdwc-image-preview-group'] {
  return create('antdwc-image-preview-group', (host) => {
    configure?.(host)
  })
}

export function frame(className = 'image-demo'): HTMLElement {
  return create('div', (element) => {
    element.className = className
  })
}

export function stateLine(text = 'ready'): HTMLElement {
  return create('div', (element) => {
    element.className = 'image-demo-state'
    element.textContent = text
  })
}

export function controls(...children: Array<Node | string>): HTMLElement {
  return create('div', (element) => {
    element.className = 'image-demo-controls'
    for (const child of children) {
      element.append(child)
    }
  })
}

export function labelled(label: string, control: Node): HTMLElement {
  return create('label', (element) => {
    element.className = 'image-demo-control'
    element.append(create('span', (text) => {
      text.textContent = label
    }), control)
  })
}

export function button(label: string, onClick: () => void, type: 'default' | 'primary' = 'primary'): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    element.type = type
    element.textContent = label
    element.addEventListener('click', onClick)
  })
}

export function numberedButton(label: string, onClick: () => void, type: 'default' | 'primary' = 'primary'): HTMLElementTagNameMap['antdwc-button'] {
  const element = create('antdwc-button', (host) => {
    host.type = type
    host.textContent = label
    host.addEventListener('click', onClick)
  })
  element.dataset.imageAction = label
  return element
}

export function cover(text: string): HTMLElement {
  return create('div', (element) => {
    element.className = 'image-demo-cover'
    element.textContent = text
  })
}

export function legend(items: Array<[string, string]>): HTMLElement {
  const container = create('div', (element) => {
    element.className = 'image-demo-legend'
  })
  for (const [label, color] of items) {
    container.append(create('span', (element) => {
      element.textContent = `■ ${label}`
      element.style.color = color
    }))
  }
  return container
}
