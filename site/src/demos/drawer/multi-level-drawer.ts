import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, stateLine } from './shared'
import './drawer-demo.css'

const code = `const child = create('antdwc-drawer', element => {
  element.title = 'Two-level Drawer'
  element.size = 320
  element.closable = false
  element.textContent = 'This is two-level drawer'
})

const parent = create('antdwc-drawer', element => {
  element.title = 'Multi-level drawer'
  element.size = 520
  element.closable = false
  element.append(create('antdwc-button', button => {
    button.type = 'primary'
    button.textContent = 'Two-level drawer'
    button.addEventListener('click', () => { child.open = true })
  }), child)
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open drawer'
  button.addEventListener('click', () => { parent.open = true })
})

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(trigger, parent)
})`

/** A 320px child drawer lives inside the 520px parent drawer content. */
export const multiLevelDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'multi-level-drawer',
  title: '多层抽屉',
  description: '外层 520px 抽屉内再开 320px 子抽屉，两层都可独立关闭。',
  code,
  render: () => {
    const state = stateLine('parent=false child=false')
    const child = drawer('Two-level Drawer', (element) => {
      element.size = 320
      element.closable = false
      element.append(create('p', (node) => {
        node.textContent = 'This is two-level drawer'
      }))
    })
    const parent = drawer('Multi-level drawer', (element) => {
      element.size = 520
      element.closable = false
    })
    const childTrigger = actionButton('Two-level drawer', () => {
      child.open = true
      state.textContent = 'parent=true child=true'
    }, 'primary')
    parent.append(childTrigger, child)
    parent.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `parent=${(event as CustomEvent).detail} child=${String(child.open)}`
    })
    child.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `parent=${String(parent.open)} child=${(event as CustomEvent).detail}`
    })
    const trigger = actionButton('Open drawer', () => {
      parent.open = true
      state.textContent = 'parent=true child=false'
    }, 'primary')
    return demoShell(trigger, parent, state)
  },
}
