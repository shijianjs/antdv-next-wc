import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = ''
  element.placement = 'right'
  element.size = 640
  element.append(create('div', profile => {
    profile.className = 'drawer-demo-profile'
    profile.append(create('h3', heading => { heading.textContent = 'User Profile' }))
    for (const value of ['Name: John Brown', 'Email: john@example.com', 'Position: CEO']) {
      profile.append(create('p', line => { line.textContent = value }))
    }
  }))
})

const list = create('div', element => {
  element.className = 'drawer-demo-user-list'
  element.append(
    create('antdwc-button', button => {
      button.textContent = 'View Profile'
      button.addEventListener('click', () => { panel.open = true })
    }),
  )
})

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(list, panel)
})`

/** A compact user list opening one shared 640px profile drawer. */
export const userProfileDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'user-profile',
  title: '用户资料',
  description: '两行用户条目共用一个 640px 抽屉；Personal / Company / Contacts 三组字段按两列排布。',
  code,
  render: () => {
    const state = stateLine('open=false')
    const panel = drawer('', (element) => {
      element.size = 640
      element.placement = 'right'
      element.closable = false
      element.append(...profileBody())
    })
    panel.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `open=${(event as CustomEvent).detail}`
    })

    const users = [
      {name: 'Lily', description: 'Progresser XTech'},
      {name: 'Lily', description: 'Progresser XTech'},
    ]
    const list = create('div', (element) => {
      element.className = 'drawer-demo-user-list'
      for (const user of users) {
        const avatar = create('antdwc-avatar', (node) => {
          node.src = 'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png'
          node.size = 40
        })
        const link = create('antdwc-typography-link', (node) => {
          node.href = 'https://ant.design/index-cn'
          node.textContent = user.name
        })
        const description = create('div', (node) => {
          node.className = 'drawer-demo-user-desc'
          node.textContent = user.description
        })
        const button = actionButton('View Profile', () => {
          panel.open = true
          state.textContent = 'open=true'
        }, 'link')
        const meta = create('div', (node) => {
          node.append(link, description)
        })
        const row = create('div', (node) => {
          node.className = 'drawer-demo-user'
          node.append(avatar, meta, button)
        })
        element.append(row)
      }
    })
    return demoShell(list, panel, state)
  },
}

function profileBody(): HTMLElement[] {
  return [
    create('p', (element) => {
      element.className = 'drawer-demo-profile-title'
      element.textContent = 'User Profile'
    }),
    section('Personal', [
      ['Full Name', 'Lily'],
      ['Account', 'AntDesign@example.com'],
      ['City', 'HangZhou'],
      ['Country', 'China'],
      ['Birthday', 'February 2, 1900'],
      ['Website', 'AntDesign@example.com'],
      ['Message', 'Make things as simple as possible but no simpler.'],
    ]),
    create('antdwc-divider'),
    section('Company', [
      ['Position', 'Programmer'],
      ['Responsibilities', 'Coding'],
      ['Department', 'XTech'],
      ['Supervisor', 'Lin'],
      ['Skills', 'C / C ++, data structures, software engineering, operating systems.'],
    ]),
    create('antdwc-divider'),
    section('Contacts', [
      ['Email', 'AntDesign@example.com'],
      ['Phone Number', '+86 181 0000 0000'],
      ['Github', 'github.com/ant-design/ant-design/'],
    ]),
  ]
}

function section(title: string, rows: [string, string][]): HTMLElement {
  return create('section', (element) => {
    element.append(create('p', (heading) => {
      heading.className = 'drawer-demo-profile-section'
      heading.textContent = title
    }))
    const grid = create('div', (node) => {
      node.className = 'drawer-demo-profile-grid'
      for (const [label, value] of rows) {
        node.append(create('div', (row) => {
          row.append(
            create('span', (name) => {
              name.className = 'drawer-demo-profile-label'
              name.textContent = `${label}:`
            }),
            create('span', (text) => {
              text.textContent = value
            }),
          )
        }))
      }
    })
    element.append(grid)
  })
}
