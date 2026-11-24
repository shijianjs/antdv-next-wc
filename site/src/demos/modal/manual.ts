import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })
let seconds = 5
let timer = 0
let instance = null

function countDown() {
  seconds = 5
  instance = window.antdwcModal.success({
    title: 'This is a notification message',
    content: 'This modal will be destroyed after ' + seconds + ' second.',
    onOk: () => { state.textContent = 'ok' },
  })
  state.textContent = 'destroy after ' + seconds + 's'
  clearInterval(timer)
  timer = setInterval(() => {
    seconds -= 1
    if (instance) {
      instance.update({ content: 'This modal will be destroyed after ' + seconds + ' second.' })
    }
    state.textContent = 'destroy after ' + seconds + 's'
  }, 1000)
  setTimeout(() => {
    clearInterval(timer)
    if (instance) instance.destroy()
    instance = null
    state.textContent = 'destroyed'
  }, 5000)
}

const trigger = create('antdwc-button', button => {
  button.textContent = 'Open modal to close in 5s'
  button.addEventListener('click', countDown)
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, state)
})`

/** A static success modal updated every second, then destroyed. */
export const manualModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'manual',
  title: '手动更新和移除',
  description: 'antdwcModal.success 返回实例：每秒 update 剩余秒数，5 秒后 destroy；状态行记录倒计时。',
  code,
  render: () => {
    const state = stateLine('seconds=5')
    let seconds = 5
    let timer = 0
    let destroyTimer = 0
    let instance: {update: (config: {content: string}) => void; destroy: () => void} | null = null
    const countDown = () => {
      seconds = 5
      instance = window.antdwcModal.success({
        title: 'This is a notification message',
        content: `This modal will be destroyed after ${seconds} second.`,
        onOk: () => {
          state.textContent = 'ok'
        },
      })
      state.textContent = `destroy after ${seconds}s`
      window.clearInterval(timer)
      window.clearTimeout(destroyTimer)
      timer = window.setInterval(() => {
        seconds -= 1
        instance?.update({content: `This modal will be destroyed after ${seconds} second.`})
        state.textContent = `destroy after ${seconds}s`
      }, 1000)
      destroyTimer = window.setTimeout(() => {
        window.clearInterval(timer)
        instance?.destroy()
        instance = null
        state.textContent = 'destroyed'
      }, 5000)
    }
    const trigger = actionButton('Open modal to close in 5s', countDown)
    return demoShell(trigger, state)
  },
}
