import {h} from 'vue'
import type {DemoDefinition} from '../../docs/demo/types'
import {antdvLogoSrc, basicSrc, button, controls, cover, fallbackSrc, forestSrc, frame, group, image, labelled, photoSrc, placeholderSrc, previewSrc, stateLine, sunsetSrc, vueLogoSrc} from './shared'
import {create, slot} from '../../dom'
import './image-demo.css'

const basicCode = `const src = ${JSON.stringify(basicSrc)}

const image = create('antdwc-image', element => {
  element.src = src
  element.alt = 'basic'
  element.width = 200
})

return image`

function renderBasic(): HTMLElement {
  return image((host) => {
    host.src = basicSrc
    host.alt = 'basic'
    host.width = 200
  })
}

export const basicImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'basic',
  title: '基本用法',
  description: '200px 宽的可预览图片；点击图片打开预览浮层，`src` / `alt` / `width` 都是宿主字段。',
  code: basicCode,
  render: renderBasic,
}

const fallbackCode = `const fallback = ${JSON.stringify(fallbackSrc)}

const image = create('antdwc-image', element => {
  element.src = 'error'
  element.alt = 'basic image'
  element.width = 200
  element.height = 200
  element.fallback = fallback
})

return image`

function renderFallback(): HTMLElement {
  return image((host) => {
    host.src = 'error'
    host.alt = 'basic image'
    host.width = 200
    host.height = 200
    host.fallback = fallbackSrc
  })
}

export const fallbackImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'fallback',
  title: '容错处理',
  description: '`src="error"` 触发加载失败，`fallback` 提供灰底兜底图；宽高固定为 200×200。',
  code: fallbackCode,
  render: renderFallback,
}

const placeholderCode = `const main = ${JSON.stringify(basicSrc)}
const placeholder = ${JSON.stringify(placeholderSrc)}

const image = create('antdwc-image', element => {
  element.src = main
  element.width = 200
  element.alt = 'basic image'
  const inner = create('antdwc-image', child => {
    child.src = placeholder
    child.width = 200
    child.preview = false
    child.alt = 'placeholder image'
  })
  inner.setAttribute('slot', 'placeholder')
  element.append(inner)
})

return image`

function renderPlaceholder(): HTMLElement {
  const placeholder = image((host) => {
    host.src = placeholderSrc
    host.width = 200
    host.preview = false
    host.alt = 'placeholder image'
  })
  placeholder.setAttribute('slot', 'placeholder')

  const main = image((host) => {
    host.src = basicSrc
    host.width = 200
    host.alt = 'basic image'
    host.append(placeholder)
  })
  return main
}

export const placeholderImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'placeholder',
  title: '渐进加载',
  description: '`placeholder` 槽里放一张低清图；主图加载完成后替换。这里用灰底 `PLACEHOLDER` 表达渐进层。',
  code: placeholderCode,
  render: renderPlaceholder,
}

const previewGroupCode = `const first = ${JSON.stringify(antdvLogoSrc)}
const second = ${JSON.stringify(vueLogoSrc)}
const items = [first, second]

let group
let applyPreview = () => {}
const openGroup = index => applyPreview(true, index)

const firstImage = create('antdwc-image', element => {
  element.src = first
  element.width = 200
  element.alt = 'svg image'
  element.preview = false
  element.addEventListener('click', () => openGroup(0))
})
const secondImage = create('antdwc-image', element => {
  element.src = second
  element.width = 200
  element.alt = 'svg image'
  element.preview = false
  element.addEventListener('click', () => openGroup(1))
})

group = create('antdwc-image-preview-group', element => {
  applyPreview = (open, current) => {
    element.preview = {
      open,
      current,
      onOpenChange(next) {
        applyPreview(next, current)
      },
      onChange(next) {
        applyPreview(open, next)
      },
    }
  }
  applyPreview(false, 0)
  element.items = items
  element.append(firstImage, secondImage)
})

return group
`

function renderPreviewGroup(): HTMLElement {
  let gallery: HTMLElementTagNameMap['antdwc-image-preview-group']
  let applyPreview = (open: boolean, current: number): void => {}
  const openGroup = (index: number): void => applyPreview(true, index)
  const first = image((host) => {
    host.src = antdvLogoSrc
    host.width = 200
    host.alt = 'svg image'
    host.preview = false
    host.addEventListener('click', () => openGroup(0))
  })
  const second = image((host) => {
    host.src = vueLogoSrc
    host.width = 200
    host.alt = 'svg image'
    host.preview = false
    host.addEventListener('click', () => openGroup(1))
  })
  gallery = group((host) => {
    applyPreview = (open, current) => {
      host.preview = {
        open,
        current,
        onOpenChange(next) {
          applyPreview(next, current)
        },
        onChange(next) {
          applyPreview(open, next)
        },
      }
    }
    applyPreview(false, 0)
    host.items = [antdvLogoSrc, vueLogoSrc]
    host.append(first, second)
  })
  return gallery
}

export const previewGroupImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'preview-group',
  title: '多张图片预览',
  description: '`antdwc-image-preview-group` 用 `items` 管理相册，点击缩略图通过 `preview.open` / `preview.current` 打开对应一张并左右切换。',
  code: previewGroupCode,
  render: renderPreviewGroup,
}

const previewGroupVisibleCode = `const items = [${JSON.stringify(photoSrc)}, ${JSON.stringify(sunsetSrc)}, ${JSON.stringify(forestSrc)}]

let group
let applyPreview = () => {}
const image = create('antdwc-image', element => {
  element.src = items[0]
  element.width = 200
  element.alt = 'webp image'
  element.preview = false
  element.addEventListener('click', () => applyPreview(true, 0))
})

group = create('antdwc-image-preview-group', element => {
  applyPreview = (open, current) => {
    element.preview = {
      open,
      current,
      onOpenChange(next) {
        applyPreview(next, current)
      },
      onChange(next) {
        applyPreview(open, next)
      },
    }
  }
  applyPreview(false, 0)
  element.items = items
  element.append(image)
})

return group
`

function renderPreviewGroupVisible(): HTMLElement {
  const items = [photoSrc, sunsetSrc, forestSrc]
  let gallery: HTMLElementTagNameMap['antdwc-image-preview-group']
  let applyPreview = (open: boolean, current: number): void => {}
  const preview = image((host) => {
    host.src = items[0]!
    host.width = 200
    host.alt = 'webp image'
    host.preview = false
    host.addEventListener('click', () => applyPreview(true, 0))
  })
  gallery = group((host) => {
    applyPreview = (open, current) => {
      host.preview = {
        open,
        current,
        onOpenChange(next) {
          applyPreview(next, current)
        },
        onChange(next) {
          applyPreview(open, next)
        },
      }
    }
    applyPreview(false, 0)
    host.items = items
    host.append(preview)
  })
  return gallery
}

export const previewGroupVisibleImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'preview-group-visible',
  title: '相册模式',
  description: '`preview-group` 的 `items` 提供三张网图，页面只放一张缩略图；点开后进入相册并支持前后切换。',
  code: previewGroupVisibleCode,
  render: renderPreviewGroupVisible,
}

const previewSrcCode = `const thumb = ${JSON.stringify(placeholderSrc)}
const full = ${JSON.stringify(previewSrc)}

const image = create('antdwc-image', element => {
  element.src = thumb
  element.width = 200
  element.alt = 'basic image'
  element.preview = { src: full }
})

return image`

function renderPreviewSrc(): HTMLElement {
  return image((host) => {
    host.src = placeholderSrc
    host.width = 200
    host.alt = 'basic image'
    host.preview = {src: previewSrc}
  })
}

export const previewSrcImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'previewSrc',
  title: '自定义预览图片',
  description: '缩略图用模糊的小图，`preview.src` 指向清晰原图；打开预览时加载大图。',
  code: previewSrcCode,
  render: renderPreviewSrc,
}

const controlledCode = `const source = ${JSON.stringify(basicSrc)}
let open = false
let scaleStep = 0.5

const state = create('div', element => {
  element.className = 'image-demo-state'
  element.textContent = 'preview: closed, scaleStep: 0.5'
})

const image = create('antdwc-image', element => {
  element.src = source
  element.width = 200
  element.alt = 'basic image'
  element.className = 'image-demo-hidden'
})

const setPreview = (next, step) => {
  open = next
  scaleStep = step
  image.preview = {
    open,
    scaleStep,
    src: source,
    onOpenChange(value) {
      setPreview(value, step)
    },
  }
  state.textContent = \`preview: \${open ? 'open' : 'closed'}, scaleStep: \${scaleStep}\`
}

const input = create('antdwc-input-number', element => {
  element.value = scaleStep
  element.min = 0.1
  element.max = 5
  element.step = 0.1
  element.addEventListener('antdwc-change', event => {
    setPreview(open, event.detail)
  })
})

const toggle = create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'show image preview'
  element.addEventListener('click', () => {
    setPreview(true, scaleStep)
  })
})

const bar = create('div', element => {
  element.className = 'image-demo-controls'
  element.append(toggle, input)
})

return create('div', element => {
  element.className = 'image-demo'
  element.append(bar, image, state)
})`

function renderControlled(): HTMLElement {
  let open = false
  let scaleStep = 0.5
  const state = stateLine('preview: closed, scaleStep: 0.5')

  const preview = image((host) => {
    host.src = basicSrc
    host.width = 200
    host.alt = 'basic image'
    host.className = 'image-demo-hidden'
  })

  const applyPreview = (next: boolean, step: number): void => {
    open = next
    scaleStep = step
    preview.preview = {
      open,
      scaleStep,
      src: basicSrc,
      onOpenChange(value) {
        applyPreview(value, step)
      },
    }
    state.textContent = `preview: ${open ? 'open' : 'closed'}, scaleStep: ${scaleStep}`
  }

  const input = create('antdwc-input-number', (host) => {
    host.value = scaleStep
    host.min = 0.1
    host.max = 5
    host.step = 0.1
    host.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as number
      if (typeof detail !== 'number') return
      applyPreview(open, detail)
    })
  })

  const toggle = button('show image preview', () => {
    applyPreview(true, scaleStep)
  })

  const body = frame()
  body.append(controls(toggle, labelled('scaleStep', input)), preview, state)
  return body
}

export const controlledImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'controlled-preview',
  title: '受控的预览',
  description: '`preview.open` 与 `preview.scaleStep` 由宿主对象控制；按钮打开，数字输入框同步缩放步长。',
  code: controlledCode,
  render: renderControlled,
}

const toolbarCode = `const source = ${JSON.stringify(basicSrc)}

const image = create('antdwc-image', element => {
  element.src = source
  element.width = 200
  element.alt = 'image-0'
  element.preview = {
    imageRender: () => {
      const wrapper = document.createElement('div')
      wrapper.style.position = 'relative'
      const picture = document.createElement('img')
      picture.src = source
      picture.style.display = 'block'
      picture.style.width = '480px'
      const toolbar = document.createElement('span')
      toolbar.setAttribute('aria-label', 'custom toolbar')
      toolbar.textContent = '←  →  ↺  -  100%  +'
      toolbar.style.background = 'rgba(0,0,0,0.1)'
      toolbar.style.borderRadius = '100px'
      toolbar.style.bottom = '16px'
      toolbar.style.color = '#fff'
      toolbar.style.left = '50%'
      toolbar.style.padding = '4px 18px'
      toolbar.style.position = 'absolute'
      toolbar.style.transform = 'translateX(-50%)'
      wrapper.append(picture, toolbar)
      return wrapper
    },
    actionsRender: () => null,
  }
})

return image`

function renderToolbar(): HTMLElement {
  return image((host) => {
    host.src = basicSrc
    host.width = 200
    host.alt = 'image-0'
    host.preview = {
      imageRender: () => {
        const toolbar = h('span', {
          'aria-label': 'custom toolbar',
          style: {
            background: 'rgba(0,0,0,0.1)',
            borderRadius: '100px',
            bottom: '16px',
            color: '#fff',
            left: '50%',
            padding: '4px 18px',
            position: 'absolute',
            transform: 'translateX(-50%)',
          },
        }, '←  →  ↺  -  100%  +')
        return h('div', {style: {position: 'relative'}}, [
          h('img', {src: basicSrc, style: {display: 'block', width: '480px'}}),
          toolbar,
        ])
      },
      actionsRender: () => null,
    }
  })
}

export const toolbarImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'toolbarRender',
  title: '自定义工具栏',
  description: '单图预览用 `preview.imageRender` 把图片与静态工具栏一起渲染；图标表达前后、重置与缩放的位置，并隐藏默认工具栏。',
  code: toolbarCode,
  render: renderToolbar,
}

const imageRenderCode = `const source = ${JSON.stringify(basicSrc)}
const videoSrc = 'https://mdn.alipayobjects.com/huamei_iwk9zp/afts/file/A*uYT7SZwhJnUAAAAAAAAAAAAADgCCAQ'

const video = () => create('video', element => {
  element.muted = true
  element.controls = true
  element.width = 520
  element.src = videoSrc
})

const first = create('antdwc-image', element => {
  element.src = source
  element.width = 200
  element.alt = 'slot image'
  element.preview = { actionsRender: () => null }
  element.append(slot('imageRender', video()))
})

const second = create('antdwc-image', element => {
  element.src = source
  element.width = 200
  element.alt = 'preview image'
  element.preview = {
    imageRender: () => video(),
    actionsRender: () => null,
  }
})

return create('div', element => {
  element.className = 'image-demo-row'
  element.append(first, second)
})`

function renderImageRender(): HTMLElement {
  const videoSrc = 'https://mdn.alipayobjects.com/huamei_iwk9zp/afts/file/A*uYT7SZwhJnUAAAAAAAAAAAAADgCCAQ'
  const video = () => h('video', {muted: true, controls: true, src: videoSrc, width: '100%'})
  const first = image((host) => {
    host.src = basicSrc
    host.width = 200
    host.alt = 'slot image'
    host.preview = {actionsRender: () => null}
    host.append(slot('imageRender', create('video', (node) => {
      node.muted = true
      node.controls = true
      node.width = 520
      node.src = videoSrc
    })))
  })
  const second = image((host) => {
    host.src = basicSrc
    host.width = 200
    host.alt = 'preview image'
    host.preview = {
      imageRender: () => video(),
      actionsRender: () => null,
    }
  })
  const row = frame('image-demo-row')
  row.append(first, second)
  return row
}

export const imageRenderImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'imageRender',
  title: '自定义预览内容',
  description: '`imageRender` 槽把预览内容换成 `<video>`，`preview.imageRender` 则返回自定义视频节点；`actionsRender: () => null` 隐藏默认工具栏。',
  code: imageRenderCode,
  render: renderImageRender,
}

const maskCode = `const first = ${JSON.stringify(basicSrc)}
const second = ${JSON.stringify(antdvLogoSrc)}
const third = ${JSON.stringify(vueLogoSrc)}

function covered(src, label, mask) {
  const image = create('antdwc-image', element => {
    element.src = src
    element.width = 100
    element.alt = label
    element.preview = { mask }
  })
  const cover = create('div', element => {
    element.className = 'image-demo-cover'
    element.textContent = label
  })
  cover.setAttribute('slot', 'cover')
  image.append(cover)
  return image
}

return create('div', element => {
  element.className = 'image-demo-row'
  element.append(
    covered(first, 'Default blur', true),
    covered(second, 'Dimmed mask', { blur: false }),
    covered(third, 'No mask', false),
  )
})`

function renderMask(): HTMLElement {
  const make = (src: string, label: string, mask: true | {blur: boolean} | false) => {
    const item = image((host) => {
      host.src = src
      host.width = 100
      host.alt = label
      host.preview = {mask}
    })
    const coverNode = cover(label)
    coverNode.setAttribute('slot', 'cover')
    item.append(coverNode)
    return item
  }
  const row = frame('image-demo-row')
  row.append(
    make(basicSrc, 'Default blur', true),
    make(antdvLogoSrc, 'Dimmed mask', {blur: false}),
    make(vueLogoSrc, 'No mask', false),
  )
  return row
}

export const maskImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'mask',
  title: '预览遮罩',
  description: '三张 100px 缩略图分别用 `mask: true`、`mask: {blur:false}`、`mask:false`；`cover` 槽显示说明文字。',
  code: maskCode,
  render: renderMask,
}
