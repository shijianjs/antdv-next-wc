import {h} from 'vue'
import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {changeText, options26, stateLine} from './shared'
import './select-demo.css'

const sortsCode = `const options = [
  {value: '1', label: 'Not Identified'}, {value: '2', label: 'Closed'},
  {value: '3', label: 'Communicated'}, {value: '4', label: 'Identified'},
  {value: '5', label: 'Resolved'}, {value: '6', label: 'Cancelled'},
]
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'value: undefined' })
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(create('antdwc-select', select => {
    select.options = options
    select.showSearch = true
    select.optionFilterProp = 'label'
    select.filterSort = (a, b) => (a.label ?? '').toLowerCase().localeCompare((b.label ?? '').toLowerCase())
    select.placeholder = 'Search to Select'
    select.style.width = '200px'
    select.addEventListener('antdwc-change', event => { state.textContent = 'value: ' + event.detail })
  }), state)
})`

/** Search with a custom alphabetical sort. */
export const searchSortsSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'search-sorts',
  title: '搜索排序',
  description: '`filterSort` 按 label 字母序排列搜索结果。',
  code: sortsCode,
  render: () => {
    const state = stateLine('value: undefined')
    const select = create('antdwc-select', (element) => {
      element.options = [
        {value: '1', label: 'Not Identified'},
        {value: '2', label: 'Closed'},
        {value: '3', label: 'Communicated'},
        {value: '4', label: 'Identified'},
        {value: '5', label: 'Resolved'},
        {value: '6', label: 'Cancelled'},
      ]
      element.showSearch = true
      element.optionFilterProp = 'label'
      element.filterSort = (a, b) => (a.label ?? '').toLowerCase().localeCompare((b.label ?? '').toLowerCase())
      element.placeholder = 'Search to Select'
      element.style.width = '200px'
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${changeText((event as CustomEvent).detail)}`
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(select, state)
    })
  },
}

const coordinateCode = `const cityData = {
  Zhejiang: ['Hangzhou', 'Ningbo', 'Wenzhou'],
  Jiangsu: ['Nanjing', 'Suzhou', 'Zhenjiang'],
}
const province = create('antdwc-select', element => {
  element.value = 'Zhejiang'
  element.options = Object.keys(cityData).map(value => ({value, label: value}))
  element.style.width = '120px'
})
const city = create('antdwc-select', element => {
  element.value = 'Hangzhou'
  element.options = cityData.Zhejiang.map(value => ({value, label: value}))
  element.style.width = '120px'
})
province.addEventListener('antdwc-change', event => {
  const value = event.detail
  city.value = cityData[value][0]
  city.options = cityData[value].map(cityName => ({value: cityName, label: cityName}))
})
return create('antdwc-flex', element => { element.gap = 'small'; element.append(province, city) })`

/** Coordinated province / city selects. */
export const coordinateSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'coordinate',
  title: '联动',
  description: '省市联动：切换省份后重建城市选项并选中首个城市。',
  code: coordinateCode,
  render: () => {
    const cityData: Record<string, string[]> = {
      Zhejiang: ['Hangzhou', 'Ningbo', 'Wenzhou'],
      Jiangsu: ['Nanjing', 'Suzhou', 'Zhenjiang'],
    }
    const province = create('antdwc-select', (element) => {
      element.value = 'Zhejiang'
      element.options = Object.keys(cityData).map(value => ({value, label: value}))
      element.style.width = '120px'
    })
    const city = create('antdwc-select', (element) => {
      element.value = 'Hangzhou'
      element.options = cityData.Zhejiang!.map(value => ({value, label: value}))
      element.style.width = '120px'
    })
    province.addEventListener('antdwc-change', (event) => {
      const value = (event as CustomEvent<string>).detail
      city.value = cityData[value]![0]
      city.options = cityData[value]!.map(cityName => ({value: cityName, label: cityName}))
    })
    return create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.append(province, city)
    })
  },
}

const searchBoxCode = `const pool = ['Hangzhou', 'Ningbo', 'Wenzhou', 'Nanjing', 'Suzhou', 'Zhenjiang']
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'search: -' })
let timer
const select = create('antdwc-select', element => {
  element.showSearch = true
  element.filterOption = false
  element.defaultActiveFirstOption = false
  element.placeholder = 'input search text'
  element.style.width = '200px'
  element.suffix = null
  element.notFoundContent = null
  element.addEventListener('antdwc-search', event => {
    const query = event.detail
    state.textContent = 'search: ' + query
    clearTimeout(timer)
    timer = setTimeout(() => {
      element.options = pool.filter(item => item.toLowerCase().includes(query.toLowerCase())).map(value => ({value, label: value}))
    }, 300)
  })
})
return create('antdwc-flex', element => { element.vertical = true; element.gap = 'small'; element.append(select, state) })`

/** Remote-search shape without a network dependency. */
export const searchBoxSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'search-box',
  title: '搜索用户',
  description: '模拟远程搜索：输入后 300ms 过滤本地候选，不依赖外部接口。',
  code: searchBoxCode,
  render: () => {
    const pool = ['Hangzhou', 'Ningbo', 'Wenzhou', 'Nanjing', 'Suzhou', 'Zhenjiang']
    const state = stateLine('search: -')
    let timer: ReturnType<typeof setTimeout> | undefined
    const select = create('antdwc-select', (element) => {
      element.showSearch = true
      element.filterOption = false
      element.defaultActiveFirstOption = false
      element.placeholder = 'input search text'
      element.style.width = '200px'
      element.suffix = null as never
      element.notFoundContent = null as never
      element.addEventListener('antdwc-search', (event) => {
        const query = String((event as CustomEvent).detail)
        state.textContent = `search: ${query}`
        clearTimeout(timer)
        timer = setTimeout(() => {
          element.options = pool
            .filter(item => item.toLowerCase().includes(query.toLowerCase()))
            .map(value => ({value, label: value}))
        }, 300)
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(select, state)
    })
  },
}

const usersCode = `const users = [
  {value: '1', label: 'Ava Swift', avatar: 'A'},
  {value: '2', label: 'Cole Reed', avatar: 'C'},
  {value: '3', label: 'Mia Blake', avatar: 'M'},
  {value: '4', label: 'Jake Stone', avatar: 'J'},
]
const select = create('antdwc-select', element => {
  element.mode = 'multiple'
  element.labelInValue = true
  element.showSearch = true
  element.autoClearSearchValue = false
  element.filterOption = false
  element.placeholder = 'Select users'
  element.options = []
  element.style.width = '100%'
  element.optionRender = ({option}) => {
    const user = option.data ?? option
    return window.h('div', {class: 'select-demo-option'}, [
      window.h('span', {class: 'select-demo-avatar'}, (user.avatar ?? user.label ?? '?').slice(0, 1)),
      window.h('span', null, user.label),
    ])
  }
  const status = window.h('span', null, 'No results found')
  element.append(slot('notFoundContent', status))
  element.addEventListener('antdwc-search', event => {
    const query = String(event.detail)
    status.textContent = 'Loading...'
    element.options = []
    setTimeout(() => {
      element.options = users.filter(user => user.label.toLowerCase().includes(query.toLowerCase()))
      status.textContent = 'No results found'
    }, 300)
  })
})
return select`

/** Remote user search with loading and option rendering. */
export const searchUsersSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'search-users',
  title: '远程搜索',
  description: '模拟防抖远程用户搜索；`notFoundContent` slot 显示加载态，`optionRender` 渲染首字母头像。',
  code: usersCode,
  render: () => {
    const users = [
      {value: '1', label: 'Ava Swift', avatar: 'A'},
      {value: '2', label: 'Cole Reed', avatar: 'C'},
      {value: '3', label: 'Mia Blake', avatar: 'M'},
      {value: '4', label: 'Jake Stone', avatar: 'J'},
    ]
    const status = create('span', (element) => { element.textContent = 'No results found' })
    let timer: ReturnType<typeof setTimeout> | undefined
    const select = create('antdwc-select', (element) => {
      element.mode = 'multiple'
      element.labelInValue = true
      element.showSearch = true
      element.autoClearSearchValue = false
      element.filterOption = false
      element.placeholder = 'Select users'
      element.options = []
      element.style.width = '100%'
      element.optionRender = ({option}) => {
        const user = (option as {data?: typeof users[number]}).data ?? option as unknown as typeof users[number]
        return h('div', {class: 'select-demo-option'}, [
          h('span', {class: 'select-demo-avatar'}, (user.avatar ?? user.label ?? '?').slice(0, 1)),
          h('span', null, user.label),
        ])
      }
      element.append(slot('notFoundContent', status))
      element.addEventListener('antdwc-search', (event) => {
        const query = String((event as CustomEvent).detail)
        clearTimeout(timer)
        status.textContent = 'Loading...'
        element.options = []
        timer = setTimeout(() => {
          element.options = users.filter(user => user.label.toLowerCase().includes(query.toLowerCase()))
          status.textContent = 'No results found'
        }, 300)
      })
    })
    return select
  },
}

const tokenCode = `const options = Array.from({length: 26}, (_, index) => {
  const value = (index + 10).toString(36) + (index + 10)
  return {value, label: value}
})
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'value: []' })
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(create('antdwc-select', select => {
    select.mode = 'tags'
    select.tokenSeparators = [',']
    select.options = options
    select.style.width = '100%'
    select.addEventListener('antdwc-change', event => { state.textContent = 'value: ' + JSON.stringify(event.detail) })
  }), state)
})`

/** Paste "Lucy,Jack" tokenizes on the comma. */
export const automaticTokenizationSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'automatic-tokenization',
  title: '自动分词',
  description: 'tags 模式下用 `tokenSeparators` 把逗号分隔的文本自动转成多个标签。',
  code: tokenCode,
  render: () => {
    const state = stateLine('value: []')
    const select = create('antdwc-select', (element) => {
      element.mode = 'tags'
      element.tokenSeparators = [',']
      element.options = options26
      element.style.width = '100%'
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${JSON.stringify((event as CustomEvent).detail)}`
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(select, state)
    })
  },
}
