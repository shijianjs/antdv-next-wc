import { create } from '../../dom'
import './not-found.css'

export function notFoundPage(route: string): HTMLElement {
  return create('article', (element) => {
    element.className = 'not-found-page'
    element.append(
      create('antdwc-result', (element) => {
        element.status = '404'
        element.title = '404'
        element.subTitle = `没有这个文档页面：${route}`
      }),
    )
    element.append(
      create('antdwc-button', (element) => {
        element.type = 'primary'
        element.href = '#/'
        element.append('回到首页')
      }),
    )
  })
}
