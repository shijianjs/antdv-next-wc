import {h} from 'vue'
import {create} from '../../dom'

export type ListItem = {
  id: number
  content: string
}

export type User = {
  id: number
  name: string
  team: string
}

export function listy(configure?: (element: HTMLElementTagNameMap['antdwc-listy']) => void): HTMLElementTagNameMap['antdwc-listy'] {
  return create('antdwc-listy', (host) => {
    host.style.width = '100%'
    configure?.(host)
  })
}

export function frame(className = 'listy-demo'): HTMLElement {
  return create('div', (element) => {
    element.className = className
  })
}

export function stateLine(text = 'ready'): HTMLElement {
  return create('div', (element) => {
    element.className = 'listy-demo-state'
    element.textContent = text
  })
}

export function controls(...children: Array<Node | string>): HTMLElement {
  return create('div', (element) => {
    element.className = 'listy-demo-controls'
    for (const child of children) {
      element.append(child)
    }
  })
}

export function labelled(label: string, control: Node): HTMLElement {
  return create('label', (element) => {
    element.className = 'listy-demo-control'
    element.append(create('span', (text) => {
      text.textContent = label
    }), control)
  })
}

export function button(label: string, onClick: () => void, type: 'default' | 'primary' = 'primary'): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    element.type = type
    element.textContent = label
    element.addEventListener('click', onClick)
  })
}

export function basicItems(count = 20): ListItem[] {
  return Array.from({length: count}, (_, index) => ({
    id: index,
    content: `Item ${index}`,
  }))
}

export const users: User[] = [
  {id: 0, name: 'Olivia', team: 'Design'},
  {id: 1, name: 'Liam', team: 'Design'},
  {id: 2, name: 'Emma', team: 'Design'},
  {id: 3, name: 'Noah', team: 'Engineering'},
  {id: 4, name: 'Ava', team: 'Engineering'},
  {id: 5, name: 'Ethan', team: 'Engineering'},
  {id: 6, name: 'Sophia', team: 'Marketing'},
  {id: 7, name: 'Lucas', team: 'Marketing'},
]

export const contacts = [
  'Aaron Baker',
  'Alice Adams',
  'Bella Carter',
  'Brian Diaz',
  'Chloe Evans',
  'Colin Foster',
  'Daisy Garcia',
  'David Hayes',
  'Elena Ingram',
  'Eric Jensen',
  'Fiona Kim',
  'Frank Lopez',
  'Grace Miller',
  'Gavin Nguyen',
  'Hannah Ortiz',
  'Henry Parker',
  'Iris Quincy',
  'Ivan Reed',
  'Jack Smith',
  'Julia Turner',
].map((name, id) => ({id, name}))

export type Notification = {
  id: number
  user: string
  message: string
  time: string
}

const notificationUsers = ['Olivia', 'Liam', 'Emma', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Lucas']
const notificationMessages = [
  'commented on your merge request',
  'invited you to the quarterly planning review. Please confirm your availability before Friday so the agenda can be finalized in time.',
  'mentioned you in the design review thread',
  'assigned you a task that is due next Monday. It covers the remaining accessibility issues found in the latest audit.',
  'starred the report you shared yesterday',
  'requested changes on your pull request. Most of the comments are about naming and the test coverage of the new cache layer.',
]
const avatarColors = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae']

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export const notifications: Notification[] = Array.from({length: 12}, (_, index) => ({
  id: index,
  user: notificationUsers[index % notificationUsers.length]!,
  message: notificationMessages[index % notificationMessages.length]!,
  time: `${pad((8 + index) % 24)}:${pad((index * 17) % 60)}`,
}))

export function userOf(index: number): string {
  return notificationUsers[index % notificationUsers.length]!
}

export function colorOf(user: string): string {
  return avatarColors[notificationUsers.indexOf(user) % avatarColors.length]!
}

export function avatar(name: string, color: string, size = 28): ReturnType<typeof h> {
  return h('span', {
    style: {
      alignItems: 'center',
      backgroundColor: color,
      borderRadius: '50%',
      color: '#fff',
      display: 'inline-flex',
      flex: '0 0 auto',
      fontSize: '12px',
      height: `${size}px`,
      justifyContent: 'center',
      width: `${size}px`,
    },
  }, name.slice(0, 1).toUpperCase())
}

export function tag(text: string, color = '#f0f0f0', textColor = 'rgba(0, 0, 0, 0.88)') {
  return h('span', {
    style: {
      background: color,
      borderRadius: '4px',
      color: textColor,
      fontSize: '12px',
      padding: '0 7px',
    },
  }, text)
}

export function muted(text: string) {
  return h('span', {style: {color: 'rgba(0, 0, 0, 0.45)'}}, text)
}
