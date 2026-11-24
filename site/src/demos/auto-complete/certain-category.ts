import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

const group = (label: string, values: string[]) => ({
  label,
  options: values.map(value => ({value, label: `${value}  ·  ${label}`})),
});

export const certainCategoryAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'certain-category',
  title: '查询模式 - 确定类目',
  description: '用分组 options 展示确定类目的查询结果，自定义输入为 `<antdwc-input-search>`。',
  code: `const auto = create('antdwc-auto-complete');
auto.styles = { root: { width: '250px' } };
auto.placeholder = 'input here';
auto.popupMatchSelectWidth = 500;
auto.options = [
  { label: 'Libraries', options: [{ value: 'AntDesign' }, { value: 'AntDesign UI' }] },
  { label: 'Solutions', options: [{ value: 'AntDesign UI FAQ' }, { value: 'AntDesign FAQ' }] },
  { label: 'Articles', options: [{ value: 'AntDesign design language' }] },
];
const input = create('antdwc-input-search');
input.size = 'large';
input.placeholder = 'input here';
auto.append(input);
return auto;`,
  render() {
    const auto = create('antdwc-auto-complete');
    auto.styles = {root: {width: '250px'}};
    auto.placeholder = 'input here';
    auto.popupMatchSelectWidth = 500;
    auto.options = [
      group('Libraries', ['AntDesign', 'AntDesign UI']),
      group('Solutions', ['AntDesign UI FAQ', 'AntDesign FAQ']),
      group('Articles', ['AntDesign design language']),
    ];
    const input = create('antdwc-input-search');
    input.size = 'large';
    input.placeholder = 'input here';
    auto.append(input);
    return auto;
  },
};
