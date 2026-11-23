import type {DemoDefinition} from '../../docs/demo/types'
import {link, paragraph, stack, text, title} from './shared'
import './typography-demo.css'

const blockContent = `AntV 是蚂蚁集团全新一代数据可视化解决方案，致力于提供一套简单方便、专业可靠、不限可能的数据可视化最佳实践。得益于丰富的业务场景和用户需求挑战，AntV 经历多年积累与不断打磨，已支撑整个阿里集团内外 20000+ 业务系统，通过了日均千万级 UV 产品的严苛考验。
我们正在基础图表，图分析，图编辑，地理空间可视化，智能可视化等各个可视化的领域耕耘，欢迎同路人一起前行。`

const code = `const blockContent = ${JSON.stringify(blockContent)}

const text = (content, props = {}) => create('antdwc-typography-text', element => {
  Object.assign(element, props)
  element.append(content)
})
const title = (content, props = {}) => create('antdwc-typography-title', element => {
  Object.assign(element, props)
  element.append(content)
})
const paragraph = (content, props = {}) => create('antdwc-typography-paragraph', element => {
  Object.assign(element, props)
  element.append(content)
})
const link = (content, href) => create('antdwc-typography-link', element => {
  element.href = href
  element.append(content)
})
const list = (items) => create('ul', element => {
  items.forEach(item => element.append(create('li', node => node.append(item)))
  )
})

const guideLinks = list([
  link('Principles', '/docs/spec/proximity'),
  link('Patterns', '/docs/spec/overview'),
  link('Resource Download', '/docs/resources'),
])
const cnLinks = list([
  link('设计原则', '/docs/spec/proximity-cn'),
  link('设计模式', '/docs/spec/overview-cn'),
  link('设计资源', '/docs/resources-cn'),
])

const sample = create('div', element => {
  element.className = 'typography-stack'
})
sample.append(
  title('Introduction'),
  paragraph('In the process of internal desktop applications development, many different design specs and implementations would be involved, which might cause designers and developers difficulties and duplication and reduce the efficiency of development.'),
  paragraph(['After massive project practice and summaries, Antdv Next, a design language for background applications, is refined by Ant UED Team, which aims to ',
    text('uniform the user interface specs for internal background projects, lower the unnecessary cost of design differences and implementation and liberate the resources of design and front-end development', {strong: true}),
    '.']),
  title('Guidelines and Resources', {level: 2}),
  paragraph(['We supply a series of design principles, practical patterns and high quality design resources (',
    text('Sketch', {code: true}), ' and ', text('Axure', {code: true}),
    '), to help people create their product prototypes beautifully and efficiently.']),
  paragraph([guideLinks]),
  paragraph(['Press ', text('Esc', {keyboard: true}), ' to exit...']),
  create('antdwc-divider'),
  title('介绍'),
  paragraph('蚂蚁的企业级产品是一个庞大且复杂的体系。这类产品不仅量级巨大且功能复杂，而且变动和并发频繁，常常需要设计与开发能够快速的做出响应。'),
  paragraph(['随着商业化的趋势,越来越多的企业级产品对更好的用户体验有了进一步的要求。基于',
    text('『确定』和『自然』', {mark: true}),
    '的设计价值观，让设计者专注于', text('更好的用户体验', {strong: true}), '。']),
  title('设计资源', {level: 2}),
  paragraph([cnLinks]),
  paragraph([create('blockquote', node => node.append(blockContent)), create('pre', node => node.append(blockContent))]),
  paragraph(['按', text('Esc', {keyboard: true}), '键退出阅读……']),
)

return sample`

function render(): HTMLElement {
  const guideLinks = document.createElement('ul')
  for (const [label, href] of [
    ['Principles', '/docs/spec/proximity'],
    ['Patterns', '/docs/spec/overview'],
    ['Resource Download', '/docs/resources'],
  ] as Array<[string, string]>) {
    const li = document.createElement('li')
    li.append(link(label, {href}))
    guideLinks.append(li)
  }

  const cnLinks = document.createElement('ul')
  for (const [label, href] of [
    ['设计原则', '/docs/spec/proximity-cn'],
    ['设计模式', '/docs/spec/overview-cn'],
    ['设计资源', '/docs/resources-cn'],
  ] as Array<[string, string]>) {
    const li = document.createElement('li')
    li.append(link(label, {href}))
    cnLinks.append(li)
  }

  return stack([
    title('Introduction'),
    paragraph('In the process of internal desktop applications development, many different design specs and implementations would be involved, which might cause designers and developers difficulties and duplication and reduce the efficiency of development.'),
    paragraph([
      'After massive project practice and summaries, Antdv Next, a design language for background applications, is refined by Ant UED Team, which aims to ',
      text('uniform the user interface specs for internal background projects, lower the unnecessary cost of design differences and implementation and liberate the resources of design and front-end development', {strong: true}),
      '.',
    ]),
    title('Guidelines and Resources', {level: 2}),
    paragraph([
      'We supply a series of design principles, practical patterns and high quality design resources (',
      text('Sketch', {code: true}),
      ' and ',
      text('Axure', {code: true}),
      '), to help people create their product prototypes beautifully and efficiently.',
    ]),
    paragraph([guideLinks]),
    paragraph(['Press ', text('Esc', {keyboard: true}), ' to exit...']),
    document.createElement('antdwc-divider'),
    title('介绍'),
    paragraph('蚂蚁的企业级产品是一个庞大且复杂的体系。这类产品不仅量级巨大且功能复杂，而且变动和并发频繁，常常需要设计与开发能够快速的做出响应。'),
    paragraph([
      '随着商业化的趋势,越来越多的企业级产品对更好的用户体验有了进一步的要求。基于',
      text('『确定』和『自然』', {mark: true}),
      '的设计价值观，让设计者专注于',
      text('更好的用户体验', {strong: true}),
      '。',
    ]),
    title('设计资源', {level: 2}),
    paragraph([cnLinks]),
    paragraph([Object.assign(document.createElement('blockquote'), {textContent: blockContent}), Object.assign(document.createElement('pre'), {textContent: blockContent})]),
    paragraph(['按', text('Esc', {keyboard: true}), '键退出阅读……']),
  ])
}

export const basicTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'basic',
  title: '基础排版',
  description: '官方文档样例：标题、段落、行内 `strong` / `code` / `mark` / `keyboard` 与链接。行内 Text 宿主现在是 `display:inline`，不会再拆断句子。',
  code,
  render,
}
