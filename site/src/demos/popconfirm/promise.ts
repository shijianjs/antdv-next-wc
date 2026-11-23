import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {setStatus, statusLine, triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const status = create('div', element => {
  element.className = 'popconfirm-status'
  element.append('Ready')
})

const popconfirm = create('antdwc-popconfirm', element => {
  element.title = 'Title'
  element.description = 'Open Popconfirm with Promise'
  element.onConfirm = () => {
    status.textContent = 'Promise pending...'
    return new Promise(resolve => {
      setTimeout(() => {
        status.textContent = 'Promise resolved after 3s'
        resolve(null)
      }, 3000)
    })
  }
  element.append(create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Open Popconfirm with Promise')
  }))
})

popconfirm.addEventListener('antdwc-openChange', event => {
  if (!event.detail) status.textContent = 'Closed'
})

return create('div', element => {
  element.append(popconfirm, status)
})`

function render(): HTMLElement {
  const status = statusLine()
  const popconfirm = create('antdwc-popconfirm', (element) => {
    element.title = 'Title'
    element.description = 'Open Popconfirm with Promise'
    element.onConfirm = () => {
      setStatus(status, 'Promise pending...')
      return new Promise((resolve) => {
        setTimeout(() => {
          setStatus(status, 'Promise resolved after 3s')
          resolve(null)
        }, 3000)
      })
    }
    element.append(triggerButton('Open Popconfirm with Promise', false))
  })
  popconfirm.addEventListener('antdwc-openChange', (event) => {
    if (!(event as CustomEvent).detail) setStatus(status, 'Closed')
  })
  return create('div', (element) => {
    element.append(popconfirm, status)
  })
}

export const promisePopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'promise',
  title: '基于 Promise 异步关闭',
  description: '`onConfirm` 返回 3 秒的 Promise；组件保持 loading 并等 Promise 结束再关闭，状态行同步回显。',
  code,
  render,
}
