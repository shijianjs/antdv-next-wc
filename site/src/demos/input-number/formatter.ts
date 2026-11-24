import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const moneyFormatter = value => {
  const [start, end] = String(value).split('.')
  const grouped = start.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',')
  return '$ ' + (end ? grouped + '.' + end : grouped)
}
const moneyParser = text => text.replace(/\\$\\s?|(,*)/g, '')
const percentFormatter = value => String(value) + '%'
const percentParser = text => text.replace('%', '')

const money = create('antdwc-input-number', element => {
  element.value = 1000
  element.formatter = moneyFormatter
  element.parser = moneyParser
})
const percent = create('antdwc-input-number', element => {
  element.value = 100
  element.min = 0
  element.max = 100
  element.formatter = percentFormatter
  element.parser = percentParser
})

return create('antdwc-flex', element => {
  element.gap = 'small'
  element.wrap = true
  element.append(money, percent)
})`

/** formatter / parser pairs for money and percentage display. */
export const formatterInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'formatter',
  title: '格式化展示',
  description: 'formatter 负责显示、parser 负责回读；金额与百分比成对使用。',
  code,
  render: () => {
    const moneyFormatter = (value?: string | number) => {
      const [start = '', end] = String(value).split('.')
      const grouped = start.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      return `$ ${end ? `${grouped}.${end}` : grouped}`
    }
    const moneyParser = (text?: string) => text?.replace(/\$\s?|(,*)/g, '') as unknown as number
    const percentFormatter = (value?: string | number) => `${value}%`
    const percentParser = (text?: string) => text?.replace('%', '') as unknown as number
    const money = create('antdwc-input-number', (element) => {
      element.value = 1000
      element.formatter = moneyFormatter
      element.parser = moneyParser
    })
    const percent = create('antdwc-input-number', (element) => {
      element.value = 100
      element.min = 0
      element.max = 100
      element.formatter = percentFormatter
      element.parser = percentParser
    })
    return create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.wrap = true
      element.append(money, percent)
    })
  },
}
