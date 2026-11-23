import type {DemoDefinition} from '../../docs/demo/types'
import {progress, stack} from './shared'
import './progress-demo.css'

const code = `const classes = {
  root: 'demo-progress-root',
  rail: 'demo-progress-rail',
  track: 'demo-progress-track',
}

const stylesFn = info => {
  const percent = info?.props?.percent ?? 0
  const hue = 200 - (200 * percent) / 100
  return {
    track: {
      backgroundImage: 'linear-gradient(to right, hsla(' + hue + ', 85%, 65%, 1), hsla(' + (hue + 30) + ', 90%, 55%, 0.95))',
      borderRadius: 8,
      transition: 'all 0.3s ease',
    },
    rail: {
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
      borderRadius: 8,
    },
  }
}

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.className = 'progress-stack'
  element.append(...[10, 20, 40, 60, 80, 99].map(percent =>
    create('antdwc-progress', child => {
      child.percent = percent
      child.classes = classes
      child.styles = stylesFn
    }),
  ))
})
return stack`

function render(): HTMLElement {
  const classes = {
    root: 'demo-progress-root',
    rail: 'demo-progress-rail',
    track: 'demo-progress-track',
  }
  const stylesFn = (info: {props?: {percent?: number}} | undefined) => {
    const percent = info?.props?.percent ?? 0
    const hue = 200 - (200 * percent) / 100
    return {
      track: {
        backgroundImage: `linear-gradient(to right, hsla(${hue}, 85%, 65%, 1), hsla(${hue + 30}, 90%, 55%, 0.95))`,
        borderRadius: 8,
        transition: 'all 0.3s ease',
      },
      rail: {
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        borderRadius: 8,
      },
    }
  }

  return stack([10, 20, 40, 60, 80, 99].map(percent => progress({
    percent,
    classes,
    styles: stylesFn as never,
  })))
}

export const styleClassProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'style-class',
  title: '语义样式',
  description: '`styles` 以函数形式按 percent 计算轨道渐变色；`classes` 名落在 shadow 内，静态页面 CSS 跨不过去，视觉由 `styles` 承担。',
  code,
  render,
}
