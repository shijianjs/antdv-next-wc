import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `const statistic = create('antdwc-statistic', element => {
  element.title = 'Active'
  element.value = 11.28
  element.precision = 2
  element.suffix = '%'
  element.classes = {
    root: 'demo-statistic-root',
    header: 'demo-statistic-header',
    title: 'demo-statistic-title',
    prefix: 'demo-statistic-prefix',
    content: 'demo-statistic-content',
    value: 'demo-statistic-value',
    suffix: 'demo-statistic-suffix',
  }
  element.styles = {
    root: {padding: 12},
    title: {letterSpacing: 1},
    prefix: {marginRight: 6},
    content: {color: '#3f8600'},
    value: {fontWeight: 700},
    suffix: {fontSize: 16},
  }
  element.append(slot('prefix', '↑'))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    statistic,
    'classes 命中 root/header/title/prefix/content/value/suffix；styles.content 给数值着色。',
  )
})`

function render(): HTMLElement {
  const statistic = create('antdwc-statistic', (element) => {
    element.title = 'Active'
    element.value = 11.28
    element.precision = 2
    element.suffix = '%'
    element.classes = {
      root: 'demo-statistic-root',
      header: 'demo-statistic-header',
      title: 'demo-statistic-title',
      prefix: 'demo-statistic-prefix',
      content: 'demo-statistic-content',
      value: 'demo-statistic-value',
      suffix: 'demo-statistic-suffix',
    }
    element.styles = {
      root: {padding: 12},
      title: {letterSpacing: 1},
      prefix: {marginRight: 6},
      content: {color: '#3f8600'},
      value: {fontWeight: 700},
      suffix: {fontSize: 16},
    }
    element.append(slot('prefix', '↑'))
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.append(
      statistic,
      'classes 命中 root/header/title/prefix/content/value/suffix；styles.content 给数值着色。',
    )
  })
}

export const semanticStatisticDemo: DemoDefinition = {
  component: 'statistic',
  slug: '_semantic',
  title: '语义 DOM',
  description: '`classes` 与 `styles` 逐层命中 root/header/title/prefix/content/value/suffix；`classes` 留在 shadow，验收需查 shadowRoot。',
  code,
  render,
}
