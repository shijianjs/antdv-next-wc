import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {caption, spin} from './shared'
import './spin-demo.css'

const code = `let spinning = false
let percent = 0
let timer = null

const stage = document.createElement('div')
stage.className = 'spin-fullscreen-stage'

const loader = create('antdwc-spin', element => {
  element.spinning = false
  element.fullscreen = true
  element.percent = 0
  element.styles = {
    root: {position: 'absolute', inset: 0},
  }
})

const status = document.createElement('div')
status.className = 'spin-status'
status.textContent = '点击按钮在卡片内模拟全屏加载。'

const show = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('Show fullscreen')
})
show.addEventListener('antdwc-click', () => {
  spinning = true
  percent = -10
  loader.spinning = true
  loader.percent = percent
  status.textContent = 'loading …'
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    percent += 5
    loader.percent = percent
    if (percent > 120) {
      clearInterval(timer)
      timer = null
      spinning = false
      loader.spinning = false
      loader.percent = 0
      status.textContent = '加载完成'
    }
  }, 100)
})

stage.append(loader, show, status)
return stage`

function render(): HTMLElement {
  let spinning = false
  let percent = 0
  let timer: ReturnType<typeof setInterval> | null = null

  const stage = document.createElement('div')
  stage.className = 'spin-fullscreen-stage'

  const loader = spin({
    spinning: false,
    fullscreen: true,
    percent: 0,
    styles: {root: {position: 'absolute', inset: 0}},
  })

  const status = document.createElement('div')
  status.className = 'spin-status'
  status.textContent = '点击按钮在卡片内模拟全屏加载。'

  const show = create('antdwc-button', element => {
    element.type = 'primary'
    element.append('Show fullscreen')
  })
  show.addEventListener('antdwc-click', () => {
    spinning = true
    percent = -10
    loader.spinning = true
    loader.percent = percent
    status.textContent = 'loading …'
    if (timer) clearInterval(timer)
    timer = setInterval(() => {
      percent += 5
      loader.percent = percent
      if (percent > 120) {
        if (timer) clearInterval(timer)
        timer = null
        spinning = false
        loader.spinning = false
        loader.percent = 0
        status.textContent = '加载完成'
      }
    }, 100)
  })

  stage.append(loader, show, status)
  return stage
}

export const fullscreenSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'fullscreen',
  title: '全屏加载',
  description: '`fullscreen` 默认 fixed 覆盖页面；卡片里用 `styles.root {position:absolute; inset:0}` 把遮罩限制在相对定位的舞台内，避免盖住站点。',
  code,
  render,
}
