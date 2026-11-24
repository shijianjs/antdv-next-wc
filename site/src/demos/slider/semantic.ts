import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const parts = ['root', 'rail', 'track', 'tracks', 'handle'] as const
const colors: Record<(typeof parts)[number], string> = {
  root: 'rgba(22, 119, 255, 0.08)',
  rail: 'rgba(250, 173, 20, 0.55)',
  track: 'rgba(82, 196, 26, 0.55)',
  tracks: 'rgba(114, 46, 209, 0.35)',
  handle: 'rgba(255, 77, 79, 0.7)',
}

const code = `const parts = ['root', 'rail', 'track', 'tracks', 'handle']
const colors = {
  root: 'rgba(22, 119, 255, 0.08)',
  rail: 'rgba(250, 173, 20, 0.55)',
  track: 'rgba(82, 196, 26, 0.55)',
  tracks: 'rgba(114, 46, 209, 0.35)',
  handle: 'rgba(255, 77, 79, 0.7)',
}

const legend = create('div', element => {
  element.className = 'slider-demo-legend'
  parts.forEach(part => {
    element.append(create('span', label => {
      label.className = 'slider-demo-legend-item'
      label.append(create('span', dot => {
        dot.className = 'slider-demo-swatch'
        dot.style.background = colors[part]
      }), part)
    }))
  })
})

const slider = create('antdwc-slider', element => {
  element.value = [20, 30, 50]
  element.range = true
  element.styles = {
    root: {background: colors.root, padding: '12px 8px'},
    rail: {background: colors.rail},
    track: {background: colors.track},
    tracks: {background: colors.tracks},
    handle: {background: colors.handle, borderColor: colors.handle},
  }
})

return create('div', element => {
  element.className = 'slider-demo-semantic'
  element.append(legend, slider)
})`

/** Five semantic parts colored independently. */
export const semanticSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: '_semantic',
  title: '语义化结构',
  description: '用 styles 给 root / rail / track / tracks / handle 上色并配图例。',
  code,
  render: () => {
    const legend = create('div', (element) => {
      element.className = 'slider-demo-legend'
      for (const part of parts) {
        element.append(create('span', (label) => {
          label.className = 'slider-demo-legend-item'
          const dot = create('span', (swatch) => {
            swatch.className = 'slider-demo-swatch'
            swatch.style.background = colors[part]
          })
          label.append(dot, part)
        }))
      }
    })
    const slider = create('antdwc-slider', (element) => {
      element.value = [20, 30, 50]
      element.range = true
      element.styles = {
        root: { background: colors.root, padding: '12px 8px' },
        rail: { background: colors.rail },
        track: { background: colors.track },
        tracks: { background: colors.tracks },
        handle: { background: colors.handle, borderColor: colors.handle },
      }
    })
    return create('div', (element) => {
      element.className = 'slider-demo-semantic'
      element.append(legend, slider)
    })
  },
}
