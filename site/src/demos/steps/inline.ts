import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './steps-demo.css'

const code = `const items = [
  { title: 'Step 1', content: 'This is Step 1' },
  { title: 'Step 2', content: 'This is Step 2' },
  { title: 'Step 3', content: 'This is Step 3' },
]
const data = [
  { title: 'Antdv Next Title 1', current: 0 },
  { title: 'Antdv Next Title 2', current: 1, status: 'error' },
  { title: 'Antdv Next Title 3', current: 2 },
  { title: 'Antdv Next Title 4', current: 1 },
]
const list = create('div', element => { element.className = 'steps-inline-list' })
data.forEach((item, index) => {
  const row = create('div', element => { element.className = 'steps-inline-row' })
  const main = create('div', element => { element.className = 'steps-inline-main' })
  main.append(create('antdwc-avatar', element => {
    element.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=' + index
  }))
  const copy = create('div', element => { element.className = 'steps-inline-copy' })
  const title = create('a', element => {
    element.className = 'steps-inline-title'
    element.href = 'https://antdv-next.com'
    element.textContent = item.title
  })
  const description = create('div', element => {
    element.className = 'steps-inline-description'
    element.textContent = 'Antdv Next, a design language for background applications, is refined by Ant UED Team'
  })
  copy.append(title, description)
  main.append(copy)
  const flow = create('div', element => { element.className = 'steps-inline-flow' })
  flow.append(create('antdwc-steps', element => {
    element.type = 'inline'
    element.current = item.current
    element.status = item.status
    element.items = items
  }))
  row.append(main, flow)
  list.append(row)
})
return list`

export const inlineStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'inline',
  title: '内联步骤',
  description: 'type="inline" 放在列表行末；第二行用 status="error" 标记流程异常。',
  code,
  render: () => {
    const items = [
      {title: 'Step 1', content: 'This is Step 1'},
      {title: 'Step 2', content: 'This is Step 2'},
      {title: 'Step 3', content: 'This is Step 3'},
    ]
    const data = [
      {title: 'Antdv Next Title 1', current: 0},
      {title: 'Antdv Next Title 2', current: 1, status: 'error' as const},
      {title: 'Antdv Next Title 3', current: 2},
      {title: 'Antdv Next Title 4', current: 1},
    ]
    const list = create('div', (element) => { element.className = 'steps-inline-list' })
    data.forEach((item, index) => {
      const row = create('div', (element) => { element.className = 'steps-inline-row' })
      const main = create('div', (element) => { element.className = 'steps-inline-main' })
      main.append(create('antdwc-avatar', (element) => {
        element.src = `https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`
      }))
      const copy = create('div', (element) => { element.className = 'steps-inline-copy' })
      const title = create('a', (element) => {
        element.className = 'steps-inline-title'
        element.href = 'https://antdv-next.com'
        element.textContent = item.title
      })
      const description = create('div', (element) => {
        element.className = 'steps-inline-description'
        element.textContent = 'Antdv Next, a design language for background applications, is refined by Ant UED Team'
      })
      copy.append(title, description)
      main.append(copy)
      const flow = create('div', (element) => { element.className = 'steps-inline-flow' })
      flow.append(create('antdwc-steps', (element) => {
        element.type = 'inline'
        element.current = item.current
        if ('status' in item) element.status = item.status
        element.items = items
      }))
      row.append(main, flow)
      list.append(row)
    })
    return list
  },
}
