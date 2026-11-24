import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

const randomInt = (max: number, min = 0) => Math.floor(Math.random() * (max - min + 1)) + min;

const result = (query: string) => Array.from({length: randomInt(5)}).map((_, index) => ({
  value: `${query}${index}`,
  label: `Found ${query} on ${query}${index}  ·  ${randomInt(200, 100)} results`,
}));

export const uncertainCategoryAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'uncertain-category',
  title: '查询模式 - 不确定类目',
  description: '搜索时随机生成若干候选结果，适合不确定类目的查询场景。',
  code: `const auto = create('antdwc-auto-complete');
auto.styles = { root: { width: '300px' } };
auto.placeholder = 'input here';
auto.popupMatchSelectWidth = 252;
auto.options = [];
const randomInt = (max, min) => Math.floor(Math.random() * (max - min + 1)) + min;
auto.showSearch = {
  onSearch: query => {
    auto.options = query ? Array.from({ length: randomInt(5) }).map((_, index) => ({
      value: query + index,
      label: 'Found ' + query + ' on ' + query + index + ' · ' + randomInt(200, 100) + ' results',
    })) : [];
  },
};
const input = create('antdwc-input-search');
input.size = 'large';
input.placeholder = 'input here';
input.enterButton = true;
auto.append(input);
return auto;`,
  render() {
    const auto = create('antdwc-auto-complete');
    auto.styles = {root: {width: '300px'}};
    auto.placeholder = 'input here';
    auto.popupMatchSelectWidth = 252;
    auto.options = [];
    auto.showSearch = {
      onSearch: (query: string) => {
        auto.options = query ? result(query) : [];
      },
    };
    const input = create('antdwc-input-search');
    input.size = 'large';
    input.placeholder = 'input here';
    input.enterButton = true;
    auto.append(input);
    return auto;
  },
};
