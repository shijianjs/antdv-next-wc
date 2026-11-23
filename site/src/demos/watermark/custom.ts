import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const field = (label, control) => {
  const box = create('antdwc-flex', element => {
    element.vertical = true
    element.gap = 'small'
    element.className = 'watermark-field'
  })
  const text = document.createElement('span')
  text.className = 'watermark-label'
  text.textContent = label
  box.append(text, control)
  return box
}

const preview = document.createElement('div')
preview.className = 'watermark-custom-preview'
;[
  'The light-speed iteration of the digital world makes products more complex.',
  'Natural user cognition: most external information is obtained through visual channels.',
  'Natural user behavior: designers should understand users, roles and task objectives.',
].forEach(line => {
  const paragraph = document.createElement('p')
  paragraph.textContent = line
  preview.append(paragraph)
})
const visual = document.createElement('div')
visual.className = 'watermark-visual'
preview.append(visual)

const watermark = create('antdwc-watermark', element => {
  element.content = 'Antdv Next'
  element.append(preview)
})

let color = 'rgba(0, 0, 0, 0.15)'
let fontSize = 16
let zIndex = 11
let rotate = -22
let gapX = 100
let gapY = 100
let offsetX = null
let offsetY = null

const apply = () => {
  watermark.font = {color, fontSize}
  watermark.zIndex = zIndex
  watermark.rotate = rotate
  watermark.gap = [gapX, gapY]
  watermark.offset = offsetX != null && offsetY != null ? [offsetX, offsetY] : undefined
}

const contentInput = create('antdwc-input', element => {
  element.value = 'Antdv Next'
  element.placeholder = 'Please enter'
})
contentInput.addEventListener('antdwc-update-value', event => {
  watermark.content = String(event.detail)
})

const colorPicker = create('antdwc-color-picker', element => {
  element.value = color
})
colorPicker.addEventListener('antdwc-update-value', event => {
  const value = event.detail
  color = typeof value === 'string' ? value : value?.toRgbString?.() ?? color
  apply()
})

const slider = (value, min, max) => create('antdwc-slider', node => {
  node.value = value
  node.min = min
  node.max = max
})

const fontSlider = slider(fontSize, 1, 100)
fontSlider.addEventListener('antdwc-update-value', event => {
  fontSize = Number(event.detail)
  apply()
})

const zSlider = slider(zIndex, 0, 100)
zSlider.addEventListener('antdwc-update-value', event => {
  zIndex = Number(event.detail)
  apply()
})

const rotateSlider = slider(rotate, -180, 180)
rotateSlider.addEventListener('antdwc-update-value', event => {
  rotate = Number(event.detail)
  apply()
})

const number = placeholder => create('antdwc-input-number', node => {
  node.placeholder = placeholder
  node.className = 'watermark-number'
})

const gapXInput = number('gapX')
gapXInput.value = gapX
gapXInput.addEventListener('antdwc-update-value', event => {
  gapX = Number(event.detail)
  apply()
})

const gapYInput = number('gapY')
gapYInput.value = gapY
gapYInput.addEventListener('antdwc-update-value', event => {
  gapY = Number(event.detail)
  apply()
})

const offsetXInput = number('offsetLeft')
offsetXInput.addEventListener('antdwc-update-value', event => {
  offsetX = event.detail == null ? null : Number(event.detail)
  apply()
})

const offsetYInput = number('offsetTop')
offsetYInput.addEventListener('antdwc-update-value', event => {
  offsetY = event.detail == null ? null : Number(event.detail)
  apply()
})

const gapRow = create('antdwc-flex', element => {
  element.gap = 'small'
  element.className = 'watermark-number-row'
})
gapRow.append(gapXInput, gapYInput)

const offsetRow = create('antdwc-flex', element => {
  element.gap = 'small'
  element.className = 'watermark-number-row'
})
offsetRow.append(offsetXInput, offsetYInput)

const settings = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.className = 'watermark-settings'
})
settings.append(
  field('Content', contentInput),
  field('Color', colorPicker),
  field('FontSize', fontSlider),
  field('zIndex', zSlider),
  field('Rotate', rotateSlider),
  field('Gap', gapRow),
  field('Offset', offsetRow),
)

const layout = create('antdwc-flex', element => {
  element.gap = 'medium'
  element.align = 'start'
  element.className = 'watermark-custom'
})
layout.append(watermark, settings)
return layout`

function render(): HTMLElement {
  const field = (label: string, control: HTMLElement): HTMLElement => {
    const box = create('antdwc-flex', element => {
      element.vertical = true
      element.gap = 'small'
      element.className = 'watermark-field'
    })
    const text = document.createElement('span')
    text.className = 'watermark-label'
    text.textContent = label
    box.append(text, control)
    return box
  }

  const preview = document.createElement('div')
  preview.className = 'watermark-custom-preview'
  ;[
    'The light-speed iteration of the digital world makes products more complex.',
    'Natural user cognition: most external information is obtained through visual channels.',
    'Natural user behavior: designers should understand users, roles and task objectives.',
  ].forEach(line => {
    const paragraph = document.createElement('p')
    paragraph.textContent = line
    preview.append(paragraph)
  })
  const visual = document.createElement('div')
  visual.className = 'watermark-visual'
  preview.append(visual)

  const watermark = create('antdwc-watermark', element => {
    element.content = 'Antdv Next'
    element.append(preview)
  })

  let color = 'rgba(0, 0, 0, 0.15)'
  let fontSize = 16
  let zIndex = 11
  let rotate = -22
  let gapX = 100
  let gapY = 100
  let offsetX: number | null = null
  let offsetY: number | null = null

  const apply = () => {
    watermark.font = {color, fontSize}
    watermark.zIndex = zIndex
    watermark.rotate = rotate
    watermark.gap = [gapX, gapY]
    watermark.offset = offsetX != null && offsetY != null ? [offsetX, offsetY] : undefined
  }

  const contentInput = create('antdwc-input', element => {
    element.value = 'Antdv Next'
    element.placeholder = 'Please enter'
  })
  contentInput.addEventListener('antdwc-update-value', event => {
    watermark.content = String((event as CustomEvent).detail)
  })

  const colorPicker = create('antdwc-color-picker', element => {
    element.value = color
  })
  colorPicker.addEventListener('antdwc-update-value', event => {
    const value = (event as CustomEvent).detail
    color = typeof value === 'string' ? value : value?.toRgbString?.() ?? color
    apply()
  })

  const slider = (value: number, min: number, max: number) => create('antdwc-slider', element => {
    element.value = value
    element.min = min
    element.max = max
  })

  const fontSlider = slider(fontSize, 1, 100)
  fontSlider.addEventListener('antdwc-update-value', event => {
    fontSize = Number((event as CustomEvent).detail)
    apply()
  })

  const zSlider = slider(zIndex, 0, 100)
  zSlider.addEventListener('antdwc-update-value', event => {
    zIndex = Number((event as CustomEvent).detail)
    apply()
  })

  const rotateSlider = slider(rotate, -180, 180)
  rotateSlider.addEventListener('antdwc-update-value', event => {
    rotate = Number((event as CustomEvent).detail)
    apply()
  })

  const number = (placeholder: string) => create('antdwc-input-number', element => {
    element.placeholder = placeholder
    element.className = 'watermark-number'
  })

  const gapXInput = number('gapX')
  gapXInput.value = gapX
  gapXInput.addEventListener('antdwc-update-value', event => {
    gapX = Number((event as CustomEvent).detail)
    apply()
  })

  const gapYInput = number('gapY')
  gapYInput.value = gapY
  gapYInput.addEventListener('antdwc-update-value', event => {
    gapY = Number((event as CustomEvent).detail)
    apply()
  })

  const offsetXInput = number('offsetLeft')
  offsetXInput.addEventListener('antdwc-update-value', event => {
    offsetX = (event as CustomEvent).detail == null ? null : Number((event as CustomEvent).detail)
    apply()
  })

  const offsetYInput = number('offsetTop')
  offsetYInput.addEventListener('antdwc-update-value', event => {
    offsetY = (event as CustomEvent).detail == null ? null : Number((event as CustomEvent).detail)
    apply()
  })

  const gapRow = create('antdwc-flex', element => {
    element.gap = 'small'
    element.className = 'watermark-number-row'
  })
  gapRow.append(gapXInput, gapYInput)

  const offsetRow = create('antdwc-flex', element => {
    element.gap = 'small'
    element.className = 'watermark-number-row'
  })
  offsetRow.append(offsetXInput, offsetYInput)

  const settings = create('antdwc-flex', element => {
    element.vertical = true
    element.gap = 'medium'
    element.className = 'watermark-settings'
  })
  settings.append(
    field('Content', contentInput),
    field('Color', colorPicker),
    field('FontSize', fontSlider),
    field('zIndex', zSlider),
    field('Rotate', rotateSlider),
    field('Gap', gapRow),
    field('Offset', offsetRow),
  )

  const layout = create('antdwc-flex', element => {
    element.gap = 'medium'
    element.align = 'start'
    element.className = 'watermark-custom'
  })
  layout.append(watermark, settings)
  return layout
}

export const customWatermarkDemo: DemoDefinition = {
  component: 'watermark',
  slug: 'custom',
  title: '自定义参数',
  description: '右侧面板实时改 content / 颜色 / 字号 / zIndex / 旋转 / 间距 / 偏移；`font`、`gap`、`offset` 都走元素属性，不写 HTML attribute。',
  code,
  render,
}
