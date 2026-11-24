import type {DemoDefinition} from '../../docs/demo/types'
import {basicSrc, button, frame, group, image, legend, sunsetSrc} from './shared'
import './image-demo.css'

const styleClassCode = `const source = ${JSON.stringify(basicSrc)}

const createImage = preview => create('antdwc-image', element => {
  element.src = source
  element.width = 160
  element.alt = 'Example image'
  element.preview = preview
})

const first = createImage(true)
first.styles = {
  root: { padding: '4px', borderRadius: '8px', overflow: 'hidden' },
  image: { borderRadius: '4px' },
}

const second = createImage(false)
second.styles = {
  root: { border: '2px solid #a594f9', borderRadius: '8px', padding: '4px' },
  image: { borderRadius: '4px', filter: 'grayscale(50%)' },
}

return create('div', element => {
  element.className = 'image-demo-row'
  element.append(first, second)
})`

function renderStyleClass(): HTMLElement {
  const first = image((host) => {
    host.src = basicSrc
    host.width = 160
    host.alt = 'Example image'
  })
  first.styles = {
    root: {padding: '4px', borderRadius: '8px', overflow: 'hidden'},
    image: {borderRadius: '4px'},
  }

  const second = image((host) => {
    host.src = basicSrc
    host.width = 160
    host.alt = 'Example image'
    host.preview = false
  })
  second.styles = {
    root: {border: '2px solid #a594f9', borderRadius: '8px', padding: '4px'},
    image: {borderRadius: '4px', filter: 'grayscale(50%)'},
  }

  const row = frame('image-demo-row')
  row.append(first, second)
  return row
}

export const styleClassImageDemo: DemoDefinition = {
  component: 'image',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '两张 160px 图分别用 `styles.root` / `styles.image` 做圆角内边距与紫色描边灰度；`classes` 只作标记。',
  code: styleClassCode,
  render: renderStyleClass,
}

const semanticCode = `const source = ${JSON.stringify(basicSrc)}
const items = [${JSON.stringify(basicSrc)}, ${JSON.stringify(sunsetSrc)}]

const holder = create('div', element => {
  element.style.minHeight = '420px'
  element.style.position = 'relative'
})

const classes = {
  root: 'image-semantic-root',
  image: 'image-semantic-image',
  cover: 'image-semantic-cover',
  popup: {
    root: 'image-semantic-popup-root',
    mask: 'image-semantic-popup-mask',
    body: 'image-semantic-popup-body',
    footer: 'image-semantic-popup-footer',
    actions: 'image-semantic-popup-actions',
    close: 'image-semantic-popup-close',
  },
}

const thumb = create('antdwc-image', element => {
  element.src = source
  element.width = 150
  element.alt = 'semantic image'
  element.classes = classes
  element.styles = {
    root: { border: '2px solid #1677ff', borderRadius: '8px', padding: '4px' },
    image: { borderRadius: '4px' },
    popup: {
      root: { position: 'absolute', inset: '0' },
    },
  }
})

const gallery = create('antdwc-image-preview-group', element => {
  element.items = items
  element.classes = classes
  element.styles = {
    popup: {
      root: { position: 'absolute', inset: '32px 0 0' },
    },
  }
  element.preview = { open: false, focusTrap: false, getContainer: () => holder }
})

const trigger = create('antdwc-button', element => {
  element.textContent = 'show grouped preview'
  element.addEventListener('click', () => {
    gallery.preview = { open: true, focusTrap: false, getContainer: () => holder }
  })
})

holder.append(thumb, gallery)
return create('div', element => {
  element.className = 'image-demo'
  element.append(trigger, holder)
})`

function renderSemantic(): HTMLElement {
  const holder = document.createElement('div')
  holder.style.minHeight = '420px'
  holder.style.position = 'relative'

  const classes = {
    root: 'image-semantic-root',
    image: 'image-semantic-image',
    cover: 'image-semantic-cover',
    popup: {
      root: 'image-semantic-popup-root',
      mask: 'image-semantic-popup-mask',
      body: 'image-semantic-popup-body',
      footer: 'image-semantic-popup-footer',
      actions: 'image-semantic-popup-actions',
      close: 'image-semantic-popup-close',
    },
  }

  const thumb = image((host) => {
    host.src = basicSrc
    host.width = 150
    host.alt = 'semantic image'
    host.classes = classes
    host.styles = {
      root: {border: '2px solid #1677ff', borderRadius: '8px', padding: '4px'},
      image: {borderRadius: '4px'},
      popup: {root: {position: 'absolute', inset: '0'}},
    }
  })

  const gallery = group((host) => {
    host.items = [basicSrc, sunsetSrc]
    host.classes = classes
    host.styles = {
      popup: {root: {position: 'absolute', inset: '32px 0 0'}},
    }
    host.preview = {open: false, focusTrap: false, getContainer: () => holder}
  })

  const trigger = button('show grouped preview', () => {
    gallery.preview = {open: true, focusTrap: false, getContainer: () => holder}
  })

  holder.append(thumb, gallery)

  const body = frame()
  body.append(
    trigger,
    legend([
      ['root', '#1677ff'],
      ['image', '#722ed1'],
      ['popup.root', '#fa8c16'],
    ]),
    holder,
  )
  return body
}

export const semanticImageDemo: DemoDefinition = {
  component: 'image',
  slug: '_semantic',
  title: '语义化结构',
  description: '`root` / `image` / `popup.root` 等语义槽用 `classes` 标记、`styles` 着色；相册浮层固定在 holder 内。',
  code: semanticCode,
  render: renderSemantic,
}
