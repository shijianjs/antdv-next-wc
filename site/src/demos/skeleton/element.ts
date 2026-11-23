import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import './skeleton-demo.css'

const code = `const skeletonButton = create('antdwc-skeleton-button', element => {
  element.className = 'skeleton-button'
})
const skeletonAvatar = create('antdwc-skeleton-avatar', element => {
  element.className = 'skeleton-avatar'
})
const skeletonInput = create('antdwc-skeleton-input', element => {
  element.className = 'skeleton-input'
})
const wideInput = create('antdwc-skeleton-input', element => {
  element.className = 'skeleton-input skeleton-input-block'
  element.block = true
})
const wideButton = create('antdwc-skeleton-button', element => {
  element.className = 'skeleton-button skeleton-button-block'
  element.block = true
})
const skeletonImage = create('antdwc-skeleton-image', element => {
  element.className = 'skeleton-image'
})
const node = create('antdwc-skeleton-node', element => {
  element.className = 'skeleton-node skeleton-node-wide'
})
const iconNode = create('antdwc-skeleton-node', element => {
  element.className = 'skeleton-node'
  const icon = create('span', node => {
    node.className = 'skeleton-node-icon'
    node.append('◔')
  })
  element.append(icon)
})

const nodes = [skeletonButton, skeletonAvatar, skeletonInput, wideButton, wideInput, skeletonImage, node, iconNode]

const activeSwitch = create('antdwc-switch')
activeSwitch.addEventListener('antdwc-update-checked', event => {
  for (const node of nodes) node.active = event.detail
})

const blockSwitch = create('antdwc-switch')
blockSwitch.addEventListener('antdwc-update-checked', event => {
  wideButton.block = event.detail
  wideInput.block = event.detail
})

const sizes = create('antdwc-radio-group', element => {
  element.value = 'medium'
  element.optionType = 'button'
  element.options = [
    {value: 'large', label: 'Large'},
    {value: 'medium', label: 'Medium'},
    {value: 'small', label: 'Small'},
  ]
})
sizes.addEventListener('antdwc-change', event => {
  const value = event.detail.target.value
  for (const node of [skeletonButton, skeletonAvatar, skeletonInput, wideButton, wideInput]) node.size = value
})

const buttonShapes = create('antdwc-radio-group', element => {
  element.value = 'default'
  element.optionType = 'button'
  element.options = ['default', 'square', 'round', 'circle'].map(shape => ({value: shape, label: shape}))
})
buttonShapes.addEventListener('antdwc-change', event => {
  skeletonButton.shape = event.detail.target.value
  wideButton.shape = event.detail.target.value
})

const avatarShapes = create('antdwc-radio-group', element => {
  element.value = 'circle'
  element.optionType = 'button'
  element.options = ['circle', 'square'].map(shape => ({value: shape, label: shape}))
})
avatarShapes.addEventListener('antdwc-change', event => {
  skeletonAvatar.shape = event.detail.target.value
})

const control = (label, node) => create('div', element => {
  element.className = 'skeleton-control'
  element.append(create('span', text => {
    text.className = 'skeleton-control-label'
    text.append(label)
  }), node)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-flex', row => {
      row.gap = 'medium'
      row.append(skeletonButton, skeletonAvatar, skeletonInput)
    }),
    wideButton,
    wideInput,
    create('antdwc-flex', row => {
      row.gap = 'medium'
      row.append(skeletonImage, node, iconNode)
    }),
    create('antdwc-divider'),
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'medium'
      row.append(
        control('Active', activeSwitch),
        control('Button and Input Block', blockSwitch),
        control('Size', sizes),
        control('Button Shape', buttonShapes),
        control('Avatar Shape', avatarShapes),
      )
    }),
  )
})`

function render(): HTMLElement {
  const skeletonButton = create('antdwc-skeleton-button', (element) => {
    element.className = 'skeleton-button'
  })
  const skeletonAvatar = create('antdwc-skeleton-avatar', (element) => {
    element.className = 'skeleton-avatar'
  })
  const skeletonInput = create('antdwc-skeleton-input', (element) => {
    element.className = 'skeleton-input'
  })
  const wideButton = create('antdwc-skeleton-button', (element) => {
    element.className = 'skeleton-button skeleton-button-block'
    element.block = true
  })
  const wideInput = create('antdwc-skeleton-input', (element) => {
    element.className = 'skeleton-input skeleton-input-block'
    element.block = true
  })
  const skeletonImage = create('antdwc-skeleton-image', (element) => {
    element.className = 'skeleton-image'
  })
  const node = create('antdwc-skeleton-node', (element) => {
    element.className = 'skeleton-node skeleton-node-wide'
  })
  const iconNode = create('antdwc-skeleton-node', (element) => {
    element.className = 'skeleton-node'
    const icon = create('span', (span) => {
      span.className = 'skeleton-node-icon'
      span.append('◔')
    })
    element.append(icon)
  })

  const nodes = [skeletonButton, skeletonAvatar, skeletonInput, wideButton, wideInput, skeletonImage, node, iconNode]

  const activeSwitch = create('antdwc-switch')
  activeSwitch.addEventListener('antdwc-update-checked', (event) => {
    for (const node of nodes) node.active = Boolean((event as CustomEvent).detail)
  })

  const blockSwitch = create('antdwc-switch')
  blockSwitch.addEventListener('antdwc-update-checked', (event) => {
    const block = Boolean((event as CustomEvent).detail)
    wideButton.block = block
    wideInput.block = block
  })

  const sizes = create('antdwc-radio-group', (element) => {
    element.value = 'medium'
    element.optionType = 'button'
    element.options = [
      {value: 'large', label: 'Large'},
      {value: 'medium', label: 'Medium'},
      {value: 'small', label: 'Small'},
    ]
  })
  sizes.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail as {target?: {value?: 'large' | 'medium' | 'small'}} | undefined
    const value = detail?.target?.value
    if (!value) return
    for (const node of [skeletonButton, skeletonAvatar, skeletonInput, wideButton, wideInput]) node.size = value
  })

  const buttonShapes = create('antdwc-radio-group', (element) => {
    element.value = 'default'
    element.optionType = 'button'
    element.options = ['default', 'square', 'round', 'circle'].map((shape) => ({value: shape, label: shape}))
  })
  buttonShapes.addEventListener('antdwc-change', (event) => {
    const value = ((event as CustomEvent).detail as {target?: {value?: 'default' | 'square' | 'round' | 'circle'}} | undefined)?.target?.value ?? 'default'
    skeletonButton.shape = value
    wideButton.shape = value
  })

  const avatarShapes = create('antdwc-radio-group', (element) => {
    element.value = 'circle'
    element.optionType = 'button'
    element.options = ['circle', 'square'].map((shape) => ({value: shape, label: shape}))
  })
  avatarShapes.addEventListener('antdwc-change', (event) => {
    const value = ((event as CustomEvent).detail as {target?: {value?: 'circle' | 'square'}} | undefined)?.target?.value ?? 'circle'
    skeletonAvatar.shape = value
  })

  const control = (label: string, node: HTMLElement): HTMLElement =>
    create('div', (element) => {
      element.className = 'skeleton-control'
      element.append(
        create('span', (text) => {
          text.className = 'skeleton-control-label'
          text.append(label)
        }),
        node,
      )
    })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'medium'
    element.append(
      create('antdwc-flex', (row) => {
        row.gap = 'medium'
        row.append(skeletonButton, skeletonAvatar, skeletonInput)
      }),
      wideButton,
      wideInput,
      create('antdwc-flex', (row) => {
        row.gap = 'medium'
        row.append(skeletonImage, node, iconNode)
      }),
      create('antdwc-divider'),
      create('antdwc-flex', (row) => {
        row.wrap = true
        row.gap = 'medium'
        row.append(
          control('Active', activeSwitch),
          control('Button and Input Block', blockSwitch),
          control('Size', sizes),
          control('Button Shape', buttonShapes),
          control('Avatar Shape', avatarShapes),
        )
      }),
    )
  })
}

export const elementSkeletonDemo: DemoDefinition = {
  component: 'skeleton',
  slug: 'element',
  title: '骨架元素',
  description: '五个新标签 `antdwc-skeleton-avatar/button/input/image/node`；Switch 用 update-checked，RadioGroup 用 change（detail.target.value），Node 的默认插槽放字符图标。',
  code,
  render,
}
