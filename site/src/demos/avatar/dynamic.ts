import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {avatar, row} from './shared'
import './avatar-demo.css'

const users = ['U', 'Lucy', 'Tom', 'Edward']
const backgrounds = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae']
const gaps = [4, 3, 2, 1]

const code = `const users = ['U', 'Lucy', 'Tom', 'Edward']
const colors = ['orange', 'purple', 'gold', 'cyan']
const backgrounds = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae']
const gaps = [4, 3, 2, 1]
let index = 0

const avatar = create('antdwc-avatar', node => {
  node.size = 'large'
  node.gap = gaps[0]
  node.styles = {root: {backgroundColor: backgrounds[0], color: '#fff'}}
  node.append(users[0])
})

const status = create('div', node => {
  node.className = 'avatar-demo-label'
  node.append('user: U / gap: 4')
})

const changeUser = create('antdwc-button', node => {
  node.size = 'small'
  node.append('ChangeUser')
})
changeUser.addEventListener('click', () => {
  index = (index + 1) % users.length
  avatar.replaceChildren(users[index])
  avatar.styles = {root: {backgroundColor: backgrounds[index], color: '#fff'}}
  status.textContent = 'user: ' + users[index] + ' / gap: ' + avatar.gap
})

const changeGap = create('antdwc-button', node => {
  node.size = 'small'
  node.append('changeGap')
})
changeGap.addEventListener('click', () => {
  const gap = avatar.gap ?? 4
  avatar.gap = gaps[(gaps.indexOf(gap) + 1) % gaps.length]
  status.textContent = 'user: ' + avatar.textContent + ' / gap: ' + avatar.gap
})

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'avatar-demo-control'
  })
  element.append(...children)
  return element
}

const output = create('div')
output.append(row(avatar, changeUser, changeGap), status)
return output`

export const dynamicAvatarDemo: DemoDefinition = {
  component: 'avatar',
  slug: 'dynamic',
  title: '自动调整字符大小',
  description: '长字符自动缩小字号；ChangeUser 轮换文本与背景，changeGap 轮换 gap。',
  code,
  render: () => {
    let index = 0
    const element = avatar(users[0]!, {size: 'large', gap: gaps[0], color: 'orange'})
    const status = create('div', node => {
      node.className = 'avatar-demo-label'
    })
    const updateStatus = (): void => {
      status.textContent = `user: ${element.textContent} / gap: ${element.gap}`
    }
    updateStatus()

    const changeUser = create('antdwc-button', node => {
      node.size = 'small'
      node.append('ChangeUser')
    })
    changeUser.addEventListener('click', () => {
      index = (index + 1) % users.length
      element.replaceChildren(users[index]!)
      element.styles = {root: {backgroundColor: backgrounds[index], color: '#fff'}}
      updateStatus()
    })

    const changeGap = create('antdwc-button', node => {
      node.size = 'small'
      node.append('changeGap')
    })
    changeGap.addEventListener('click', () => {
      const gap = element.gap ?? 4
      element.gap = gaps[(gaps.indexOf(gap) + 1) % gaps.length]!
      updateStatus()
    })

    const output = document.createElement('div')
    output.append(row(element, changeUser, changeGap), status)
    return output
  },
}
