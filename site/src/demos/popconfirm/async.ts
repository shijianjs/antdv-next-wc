import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {setStatus, statusLine, triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const status = create('div', element => {
  element.className = 'popconfirm-status'
  element.append('Ready')
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Open Popconfirm with async logic')
  button.addEventListener('click', () => { popconfirm.open = true })
})

const popconfirm = create('antdwc-popconfirm', element => {
  element.open = false
  element.title = 'Title'
  element.description = 'Open Popconfirm with async logic'
  element.append(trigger)
})

popconfirm.addEventListener('antdwc-confirm', () => {
  popconfirm.okButtonProps = {loading: true}
  status.textContent = 'Loading...'
  setTimeout(() => {
    popconfirm.open = false
    popconfirm.okButtonProps = {loading: false}
    status.textContent = 'Confirmed after 2s'
  }, 2000)
})
popconfirm.addEventListener('antdwc-cancel', () => {
  popconfirm.open = false
  status.textContent = 'Cancelled'
})

return create('div', element => {
  element.append(popconfirm, status)
})`

function render(): HTMLElement {
  const status = statusLine()
  const popconfirm = create('antdwc-popconfirm', (element) => {
    element.open = false
    element.title = 'Title'
    element.description = 'Open Popconfirm with async logic'
  })
  const trigger = triggerButton('Open Popconfirm with async logic')
  trigger.type = 'primary'
  trigger.addEventListener('click', () => {
    popconfirm.open = true
  })
  popconfirm.append(trigger)
  popconfirm.addEventListener('antdwc-confirm', () => {
    popconfirm.okButtonProps = {loading: true}
    setStatus(status, 'Loading...')
    setTimeout(() => {
      popconfirm.open = false
      popconfirm.okButtonProps = {loading: false}
      setStatus(status, 'Confirmed after 2s')
    }, 2000)
  })
  popconfirm.addEventListener('antdwc-cancel', () => {
    popconfirm.open = false
    setStatus(status, 'Cancelled')
  })
  return create('div', (element) => {
    element.append(popconfirm, status)
  })
}

export const asyncPopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'async',
  title: '异步关闭',
  description: '`open` 受控 + `okButtonProps={loading:true}`，确认后 2 秒才关闭；取消立即关闭。',
  code,
  render,
}
