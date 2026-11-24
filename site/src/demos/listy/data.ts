import {h} from 'vue'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, controls, frame, labelled, listy, notifications, stateLine} from './shared'
import {create as createElement} from '../../dom'
import './listy-demo.css'

const scrollCode = `const items = Array.from({ length: 60 }, (_, index) => ({
  id: index,
  group: \`Group \${Math.floor(index / 10)}\`,
}))

const list = create('antdwc-listy', element => {
  element.items = items
  element.height = 400
  element.rowKey = item => item.id
  element.sticky = true
  element.group = { key: item => item.group, title: group => group }
  element.itemRender = item => \`Item \${item.id}\`
})

return list`

type ScrollItem = {
  id: number
  group: string
}

const scrollItems: ScrollItem[] = Array.from({length: 60}, (_, index) => ({
  id: index,
  group: `Group ${Math.floor(index / 10)}`,
}))

const scrollGroups = Array.from({length: 6}, (_, index) => `Group ${index}`)

function renderScrollTo(): HTMLElement {
  const status = stateLine('scrollTop: 0px')
  const list = listy((host) => {
    host.items = scrollItems
    host.height = 400
    host.rowKey = (item: ScrollItem) => item.id
    host.sticky = true
    host.group = {key: (item: ScrollItem) => item.group, title: (group: unknown) => String(group)}
    host.itemRender = (item: ScrollItem) => `Item ${item.id}`
    host.addEventListener('antdwc-scroll', (event) => {
      const detail = (event as CustomEvent).detail as Event
      const target = detail?.currentTarget as HTMLElement | null
      if (target) {
        status.textContent = `scrollTop: ${Math.round(target.scrollTop)}px`
      }
    })
  })

  let align: 'top' | 'bottom' | 'auto' = 'top'
  let key = 40
  let groupKey = 'Group 3'

  const alignControl = createElement('antdwc-segmented', (element) => {
    element.options = ['top', 'bottom', 'auto']
    element.value = align
    element.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as {value?: string} | string
      align = (typeof detail === 'string' ? detail : detail?.value ?? 'top') as typeof align
    })
  })
  const keyControl = createElement('antdwc-input-number', (element) => {
    element.value = key
    element.min = 0
    element.max = 59
    element.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as number
      if (typeof detail === 'number') {
        key = detail
      }
    })
  })
  const groupControl = createElement('antdwc-select', (element) => {
    element.value = groupKey
    element.options = scrollGroups.map((group) => ({label: group, value: group}))
    element.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as string
      if (typeof detail === 'string') {
        groupKey = detail
      }
    })
  })

  const toolbar = controls(
    labelled('align', alignControl),
    labelled('item', keyControl),
    button('Scroll to item', () => (list as unknown as {scrollTo: (options: unknown) => void}).scrollTo({key, align})),
    labelled('group', groupControl),
    button('Scroll to group', () => (list as unknown as {scrollTo: (options: unknown) => void}).scrollTo({groupKey, align})),
    button('Back to top', () => (list as unknown as {scrollTo: (options: unknown) => void}).scrollTo(0), 'default'),
  )

  const body = frame()
  body.append(toolbar, list, status)
  return body
}

export const scrollToListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'scroll-to',
  title: '滚动控制',
  description: '宿主 `scrollTo({key | groupKey, align})` 跳到数据项或分组；`scrollTo(0)` 回顶，`antdwc-scroll` 回传原生滚动位置。',
  code: scrollCode,
  render: renderScrollTo,
}

const richCode = `const notifications = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  user: ['Olivia', 'Liam', 'Emma', 'Noah'][index % 4],
  message: 'commented on your merge request',
  time: '08:00',
}))

const list = create('antdwc-listy', element => {
  element.items = notifications
  element.height = 400
  element.rowKey = item => item.id
  element.itemRender = item => \`\${item.user} \${item.time} \${item.message}\`
})

return list`

function renderRich(): HTMLElement {
  return listy((host) => {
    host.items = notifications
    host.height = 400
    host.rowKey = (item: {id: number}) => item.id
    host.itemRender = (item: typeof notifications[number]) => h('div', {
      style: {alignItems: 'flex-start', display: 'flex', gap: '12px', padding: '4px 0'},
    }, [
      h('span', {
        style: {
          alignItems: 'center',
          backgroundColor: ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae'][item.id % 4],
          borderRadius: '50%',
          color: '#fff',
          display: 'inline-flex',
          flex: '0 0 auto',
          height: '32px',
          justifyContent: 'center',
          width: '32px',
        },
      }, item.user.slice(0, 1)),
      h('div', {style: {display: 'flex', flex: '1 1 auto', flexDirection: 'column', gap: '2px', minWidth: '0'}}, [
        h('div', {style: {display: 'flex', gap: '8px', justifyContent: 'space-between'}}, [
          h('strong', item.user),
          h('span', {style: {color: 'rgba(0, 0, 0, 0.45)', fontSize: '12px'}}, item.time),
        ]),
        h('span', {style: {color: 'rgba(0, 0, 0, 0.65)', fontSize: '13px'}}, item.message),
      ]),
    ])
  })
}

export const richListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'rich',
  title: '复杂内容',
  description: '`itemRender` 返回任意 VNode：头像、两行文本与时间；行高由内容自然撑开。',
  code: richCode,
  render: renderRich,
}

const dragCode = `const items = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  content: \`Item \${index}\`,
}))

const list = create('antdwc-listy', element => {
  element.items = items
  element.height = 400
  element.rowKey = item => item.id
  element.itemRender = item => \`⋮⋮  \${item.content}\`
})

return list`

type DragItem = {
  id: number
  content: string
}

function renderDrag(): HTMLElement {
  const items = Array.from({length: 20}, (_, index): DragItem => ({id: index, content: `Item ${index}`}))
  let from = -1

  return listy((host) => {
    host.items = items
    host.height = 400
    host.rowKey = (item: DragItem) => item.id
    host.itemRender = (item: DragItem, index: number) => h('div', {
      draggable: true,
      style: {
        alignItems: 'center',
        cursor: 'move',
        display: 'flex',
        gap: '10px',
        padding: '2px 0',
      },
      onDragstart: (event: DragEvent) => {
        from = index
        event.dataTransfer?.setData('text/plain', String(item.id))
      },
      onDragover: (event: DragEvent) => event.preventDefault(),
      onDrop: (event: DragEvent) => {
        event.preventDefault()
        if (from < 0 || from === index) {
          return
        }
        const next = [...items]
        const [moved] = next.splice(from, 1)
        next.splice(index, 0, moved!)
        items.splice(0, items.length, ...next)
        host.items = next
        from = -1
      },
    }, [
      h('span', {style: {color: 'rgba(0, 0, 0, 0.45)', fontSize: '16px'}}, '⋮⋮'),
      h('span', item.content),
    ])
  })
}

export const dragListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'drag-sorting',
  title: '拖拽排序',
  description: '行内 `draggable` 与 dragstart/dragover/drop 组合完成重排；拖拽柄用 `⋮⋮` 表达，数据顺序仍是宿主 `items`。',
  code: dragCode,
  render: renderDrag,
}

const infiniteCode = `const PAGE_SIZE = 50
let items = Array.from({ length: PAGE_SIZE }, (_, index) => ({
  id: index,
  content: \`Item \${index}\`,
}))

const list = create('antdwc-listy', element => {
  element.items = items
  element.virtual = true
  element.height = 400
  element.rowKey = item => item.id
  element.itemRender = item => item.content
  element.addEventListener('antdwc-scroll', event => {
    const target = event.detail.currentTarget
    if (target.scrollHeight - target.scrollTop - target.clientHeight < 200) {
      items = items.concat(Array.from({ length: PAGE_SIZE }, (_, index) => ({
        id: items.length + index,
        content: \`Item \${items.length + index}\`,
      })))
      element.items = items
    }
  })
})

return list`

function renderInfinite(): HTMLElement {
  const items = Array.from({length: 50}, (_, index) => ({id: index, content: `Item ${index}`}))
  const status = stateLine('50 items loaded')
  let loading = false

  const list = listy((host) => {
    host.items = items
    host.virtual = true
    host.height = 400
    host.rowKey = (item: {id: number}) => item.id
    host.itemRender = (item: {content: string}) => item.content
    host.addEventListener('antdwc-scroll', (event) => {
      const target = ((event as CustomEvent).detail as Event)?.currentTarget as HTMLElement | null
      if (!target || loading || target.scrollHeight - target.scrollTop - target.clientHeight > 200) {
        return
      }
      loading = true
      status.textContent = 'loading…'
      window.setTimeout(() => {
        const next = items.concat(Array.from({length: 50}, (_, index) => ({
          id: items.length + index,
          content: `Item ${items.length + index}`,
        })))
        items.splice(0, items.length, ...next)
        host.items = next
        status.textContent = `${next.length} items loaded`
        loading = false
      }, 500)
    })
  })

  const body = frame()
  body.append(list, status)
  return body
}

export const infiniteListyDemo: DemoDefinition = {
  component: 'listy',
  slug: 'infinite',
  title: '无限加载',
  description: '`antdwc-scroll` 里判断距底 200px，再追加 50 条；`virtual` 保证数据累积后仍只渲染视口。',
  code: infiniteCode,
  render: renderInfinite,
}
