import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const content = {tab1: 'content1', tab2: 'content2'}
const body = create('div', element => { element.append(content.tab1) })
const first = create('antdwc-card', element => {
  element.title = 'Card title'
  element.tabList = [{key: 'tab1', label: 'tab1'}, {key: 'tab2', label: 'tab2'}]
  element.activeTabKey = 'tab1'
  element.styles = {root: {width: '100%'}}
  element.append(slot('extra', create('a', link => { link.href = '#'; link.append('More') })))
  element.append(body)
})
first.addEventListener('antdwc-tabChange', event => {
  first.activeTabKey = event.detail
  body.replaceChildren(content[event.detail])
})
const noTitle = {article: 'article content', app: 'app content', project: 'project content'}
const body2 = create('div', element => { element.append(noTitle.app) })
const second = create('antdwc-card', element => {
  element.tabList = [{key: 'article', label: 'article'}, {key: 'app', label: 'app'}, {key: 'project', label: 'project'}]
  element.activeTabKey = 'app'
  element.styles = {root: {width: '100%'}}
  element.tabProps = {size: 'medium'}
  element.append(slot('tabBarExtraContent', create('a', link => { link.href = '#'; link.append('More') })))
  element.append(body2)
})
second.addEventListener('antdwc-tabChange', event => {
  second.activeTabKey = event.detail
  body2.replaceChildren(noTitle[event.detail])
})
const wrapper = create('div', element => { element.className = 'card-demo-stack' })
wrapper.append(first, second)
return wrapper`

export const tabsCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'tabs',
  title: '带页签',
  description: 'tabList 生成页签，activeTabKey 受控；tabChange 写回并替换正文。第二张卡用 tabBarExtraContent。',
  code,
  render: () => {
    const content: Record<string, string> = {tab1: 'content1', tab2: 'content2'}
    const body = create('div', (element) => {
      element.append(content.tab1 ?? '')
    })
    const first = create('antdwc-card', (element) => {
      element.title = 'Card title'
      element.tabList = [{key: 'tab1', label: 'tab1'}, {key: 'tab2', label: 'tab2'}]
      element.activeTabKey = 'tab1'
      element.styles = {root: {width: '100%'}}
      element.append(slot('extra', create('a', (link) => {
        link.href = '#'
        link.append('More')
      })))
      element.append(body)
    })
    first.addEventListener('antdwc-tabChange', (event) => {
      const key = (event as CustomEvent).detail
      first.activeTabKey = key
      body.replaceChildren(content[key] ?? '')
    })
    const noTitle: Record<string, string> = {
      article: 'article content',
      app: 'app content',
      project: 'project content',
    }
    const body2 = create('div', (element) => {
      element.append(noTitle.app ?? '')
    })
    const second = create('antdwc-card', (element) => {
      element.tabList = [
        {key: 'article', label: 'article'},
        {key: 'app', label: 'app'},
        {key: 'project', label: 'project'},
      ]
      element.activeTabKey = 'app'
      element.styles = {root: {width: '100%'}}
      element.tabProps = {size: 'medium'}
      element.append(slot('tabBarExtraContent', create('a', (link) => {
        link.href = '#'
        link.append('More')
      })))
      element.append(body2)
    })
    second.addEventListener('antdwc-tabChange', (event) => {
      const key = (event as CustomEvent).detail
      second.activeTabKey = key
      body2.replaceChildren(noTitle[key] ?? '')
    })
    const wrapper = create('div', (element) => {
      element.className = 'card-demo-stack'
    })
    wrapper.append(first, second)
    return wrapper
  },
}
