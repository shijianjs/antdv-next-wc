import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const getGradientColor = percentage => {
  const start = [135, 208, 104]
  const end = [255, 204, 199]
  const mid = start.map((value, index) => {
    const delta = end[index] - value
    return (value + delta * percentage).toFixed(0)
  })
  return 'rgb(' + mid.join(',') + ')'
}

const value = [0, 10, 20]
const slider = create('antdwc-slider', element => {
  element.value = value
  element.range = true
  element.styles = {
    track: {background: 'transparent'},
    tracks: {
      background: 'linear-gradient(to right, ' +
        getGradientColor(value[0] / 100) + ' 0%, ' +
        getGradientColor(value[value.length - 1] / 100) + ' 100%)',
    },
  }
})

return create('div', element => {
  element.className = 'slider-demo-stack'
  element.append(slider)
})`

/** Three handles with a gradient spanning the whole tracks layer. */
export const multipleSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'multiple',
  title: '多点组合',
  description: 'range 模式下 value 放三个点，styles.tracks 画出跨段渐变。',
  code,
  render: () => {
    const getGradientColor = (percentage: number) => {
      const start = [135, 208, 104]
      const end = [255, 204, 199]
      const mid = start.map((value, index) => {
        const delta = (end[index] ?? 0) - value
        return (value + delta * percentage).toFixed(0)
      })
      return `rgb(${mid.join(',')})`
    }
    const value = [0, 10, 20]
    const first = value[0] ?? 0
    const last = value[value.length - 1] ?? 0
    const slider = create('antdwc-slider', (element) => {
      element.value = value
      element.range = true
      element.styles = {
        track: { background: 'transparent' },
        tracks: {
          background: `linear-gradient(to right, ${getGradientColor(first / 100)} 0%, ${getGradientColor(last / 100)} 100%)`,
        },
      }
    })
    return create('div', (element) => {
      element.className = 'slider-demo-stack'
      element.append(slider)
    })
  },
}
