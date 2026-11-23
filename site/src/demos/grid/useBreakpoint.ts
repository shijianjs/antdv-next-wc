import type {DemoDefinition} from '../../docs/demo/types'
import './grid-demo.css'

const breakpoints: Array<[string, string]> = [
  ['xs', '(min-width: 0px)'],
  ['sm', '(min-width: 576px)'],
  ['md', '(min-width: 768px)'],
  ['lg', '(min-width: 992px)'],
  ['xl', '(min-width: 1200px)'],
  ['xxl', '(min-width: 1600px)'],
]

const code = `const breakpoints = [
  ['xs', '(min-width: 0px)'],
  ['sm', '(min-width: 576px)'],
  ['md', '(min-width: 768px)'],
  ['lg', '(min-width: 992px)'],
  ['xl', '(min-width: 1200px)'],
  ['xxl', '(min-width: 1600px)'],
]

const tagList = create('div', element => {
  element.className = 'grid-breakpoint'
})

const update = () => {
  tagList.replaceChildren(...breakpoints
    .filter(([, query]) => window.matchMedia(query).matches)
    .map(([name]) => create('antdwc-tag', element => {
      element.color = 'blue'
      element.append(name)
    })))
}

update()
window.addEventListener('resize', update)

const wrap = create('div', element => {
  element.className = 'grid-breakpoint'
  element.append('Current break point:', tagList)
})

return wrap`

function render(): HTMLElement {
  const tagList = document.createElement('div')
  tagList.className = 'grid-breakpoint'

  const update = (): void => {
    const tags = breakpoints
      .filter(([, query]) => window.matchMedia(query).matches)
      .map(([name]) => {
        const tag = document.createElement('antdwc-tag') as HTMLElement & {color: string}
        tag.color = 'blue'
        tag.textContent = name
        return tag
      })
    tagList.replaceChildren(...tags)
  }

  update()
  window.addEventListener('resize', update)

  const wrap = document.createElement('div')
  wrap.className = 'grid-breakpoint'
  wrap.append('Current break point:', tagList)
  return wrap
}

export const useBreakpointGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'useBreakpoint',
  title: '响应式断点',
  description: '上游 `useBreakpoint` 是 Vue hook，WC 侧用 `window.matchMedia` 复刻同一组断点，窗口变化时实时刷新 Tag。不是等价 Hook API。',
  code,
  render,
}
