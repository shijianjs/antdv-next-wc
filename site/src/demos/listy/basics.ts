import {h} from 'vue'
import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {avatar, basicItems, contacts, frame, listy, tag, users} from './shared'
import './listy-demo.css'

const basicCode = `const items = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  content: \`Item \${index}\`,
}))

const list = create('antdwc-listy', element => {
  element.items = items
  element.height = 400
  element.rowKey = item => item.id
  element.itemRender = item => item.content
})

return list`

function renderBasic(): HTMLElement {
  return listy((host) => {
    host.items = basicItems(20)
    host.height = 400
    host.rowKey = (item: {id: number}) => item.id
    host.itemRender = (item: {content: string}) => item.content
  })
}

export const basicListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'basic',
  title: '基础',
  description: '`items` 驱动列表，`rowKey` 与 `itemRender` 是宿主函数字段；20 条数据放在 400px 高的滚动容器里。',
  code: basicCode,
  render: renderBasic,
}

const hoverableCode = `const items = Array.from({ length: 4 }, (_, index) => ({
  id: index,
  content: \`Item \${index}\`,
}))

function makeList(rowHoverable) {
  return create('antdwc-listy', element => {
    element.items = items
    element.rowHoverable = rowHoverable
    element.height = 240
    element.rowKey = item => item.id
    element.itemRender = item => item.content
  })
}

return create('div', element => {
  element.className = 'listy-demo-grid'
  element.append(makeList(true), makeList(false))
})`

function section(title: string, list: HTMLElement): HTMLElement {
  return create('section', (element) => {
    element.className = 'listy-demo-section'
    const heading = document.createElement('h5')
    heading.textContent = title
    element.append(heading, list)
  })
}

function renderHoverable(): HTMLElement {
  const items = basicItems(4)
  const makeList = (rowHoverable: boolean) => listy((host) => {
    host.items = items
    host.rowHoverable = rowHoverable
    host.height = 260
    host.rowKey = (item: {id: number}) => item.id
    host.itemRender = (item: {content: string}) => item.content
  })
  const grid = frame('listy-demo-grid')
  grid.append(section('Default', makeList(true)), section('rowHoverable=false', makeList(false)))
  return grid
}

export const hoverableListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'row-hoverable-debug',
  title: '关闭行悬浮效果',
  description: '`rowHoverable=false` 关掉行的 hover 背景，和默认列表并排对照。',
  code: hoverableCode,
  render: renderHoverable,
}

const virtualCode = `const items = Array.from({ length: 10000 }, (_, index) => ({
  id: index,
  content: \`Item \${index}\`,
}))

const list = create('antdwc-listy', element => {
  element.items = items
  element.virtual = true
  element.height = 400
  element.rowKey = item => item.id
  element.itemRender = item => item.content
})

return list`

function renderVirtual(): HTMLElement {
  return listy((host) => {
    host.items = basicItems(10000)
    host.virtual = true
    host.height = 400
    host.rowKey = (item: {id: number}) => item.id
    host.itemRender = (item: {content: string}) => item.content
  })
}

export const virtualListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'virtual',
  title: '虚拟滚动',
  description: '一万条数据开启 `virtual`，只渲染视口内的行；滚动时列表保持流畅。',
  code: virtualCode,
  render: renderVirtual,
}

const horizontalCode = `const items = Array.from({ length: 1000 }, (_, index) => ({
  id: index,
  name: \`User \${index}\`,
  email: \`user.\${index}@ant.design\`,
  address: \`No. \${index} Zhongshan Road, Xihu District, Hangzhou, Zhejiang\`,
  status: index % 2 ? 'Active' : 'Inactive',
}))

const list = create('antdwc-listy', element => {
  element.items = items
  element.virtual = true
  element.height = 400
  element.setAttribute('scroll-width', '1000')
  element.rowKey = item => item.id
  element.sticky = true
  element.group = {
    key: item => Math.floor(item.id / 50),
    title: key => \`User \${key * 50} - \${key * 50 + 49}\`,
  }
  element.itemRender = item => \`\${item.name} | \${item.email} | \${item.status}\`
})

return list`

type WideRow = {
  id: number
  name: string
  email: string
  address: string
  status: string
}

const wideRows: WideRow[] = Array.from({length: 1000}, (_, index) => ({
  id: index,
  name: `User ${index}`,
  email: `user.${index}@ant.design`,
  address: `No. ${index} Zhongshan Road, Xihu District, Hangzhou, Zhejiang`,
  status: index % 2 ? 'Active' : 'Inactive',
}))

function renderHorizontal(): HTMLElement {
  return listy((host) => {
    host.items = wideRows
    host.virtual = true
    host.height = 400
    host.setAttribute('scroll-width', '1000')
    host.rowKey = (item: WideRow) => item.id
    host.sticky = true
    host.group = {
      key: (item: WideRow) => Math.floor(item.id / 50),
      title: (key: unknown) => `User ${Number(key) * 50} - ${Number(key) * 50 + 49}`,
    }
    host.itemRender = (item: WideRow) => h('div', {
      style: {
        alignItems: 'center',
        display: 'flex',
        gap: '16px',
        whiteSpace: 'nowrap',
      },
    }, [
      h('span', {style: {flex: '0 0 100px'}}, item.name),
      h('span', {style: {flex: '0 0 220px'}}, item.email),
      h('span', {style: {flex: '0 0 480px'}}, item.address),
      tag(item.status, item.status === 'Active' ? '#f6ffed' : '#f5f5f5', item.status === 'Active' ? '#389e0d' : 'rgba(0, 0, 0, 0.65)'),
    ])
  })
}

export const horizontalListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'horizontal',
  title: '横向滚动',
  description: '`virtual + scrollWidth=1000` 让列宽 1000px 的表格行横向滚动；分组标题吸顶。',
  code: horizontalCode,
  render: renderHorizontal,
}

const groupCode = `const contacts = ['Aaron Baker', 'Alice Adams', 'Bella Carter', 'Brian Diaz'].map((name, id) => ({ id, name }))

const list = create('antdwc-listy', element => {
  element.items = contacts
  element.height = 400
  element.rowKey = item => item.id
  element.sticky = true
  element.group = {
    key: item => item.name.charAt(0),
    title: letter => letter,
  }
  element.itemRender = item => item.name
})

return list`

function renderGroup(): HTMLElement {
  return listy((host) => {
    host.items = contacts
    host.height = 400
    host.rowKey = (item: {id: number}) => item.id
    host.sticky = true
    host.group = {
      key: (item: {name: string}) => item.name.charAt(0),
      title: (letter: unknown) => String(letter),
    }
    host.itemRender = (item: {name: string}) => h('div', {
      style: {alignItems: 'center', display: 'flex', gap: '8px'},
    }, [
      avatar(item.name, ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae', '#87d068'][item.name.charCodeAt(0) % 5]!),
      h('span', item.name),
    ])
  })
}

export const groupListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'group',
  title: '分组与吸顶',
  description: '`group` 从姓名首字母派生分组，`sticky` 让当前分组标题吸顶；每行用头像 + 姓名表达联系人。',
  code: groupCode,
  render: renderGroup,
}

const styleClassCode = `const users = [
  { id: 0, name: 'Olivia', team: 'Design' },
  { id: 1, name: 'Liam', team: 'Design' },
  { id: 2, name: 'Emma', team: 'Design' },
  { id: 3, name: 'Noah', team: 'Engineering' },
]

const list = create('antdwc-listy', element => {
  element.items = users
  element.height = 260
  element.rowKey = user => user.id
  element.sticky = true
  element.group = { key: user => user.team, title: team => team }
  element.itemRender = user => user.name
  element.classes = { root: 'listy-custom-root', groupHeader: 'listy-custom-group-header' }
  element.styles = { item: { fontStyle: 'italic' } }
})

return list`

const styleClassesDemo: DemoDefinition = {
  component: 'listy',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '`classes` 只作标记，shadow DOM 内的可见样式由 `styles.item` 的斜体和 `styles.root` 的边框提供。',
  code: styleClassCode,
  render: () => listy((host) => {
    host.items = users
    host.height = 260
    host.rowKey = (user: {id: number}) => user.id
    host.sticky = true
    host.group = {key: (user: {team: string}) => user.team, title: (team: unknown) => String(team)}
    host.itemRender = (user: {name: string}) => user.name
    host.classes = {root: 'listy-custom-root', groupHeader: 'listy-custom-group-header'}
    host.styles = {
      root: {border: '1px solid #91caff', borderRadius: '8px', overflow: 'hidden'},
      groupHeader: {background: '#e6f4ff', color: '#1677ff'},
      item: {fontStyle: 'italic'},
    }
  }),
}

export const styleClassListyDemo = styleClassesDemo
