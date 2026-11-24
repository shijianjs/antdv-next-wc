import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

export const customAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'custom',
  title: '自定义输入组件',
  description: '在默认 slot 里放 `<antdwc-textarea>`，AutoComplete 会把它当作自定义输入组件。',
  code: `const auto = create('antdwc-auto-complete');
auto.styles = { root: { width: '220px' } };
auto.options = [];
auto.showSearch = {
  onSearch: value => {
    auto.options = value ? [{ value }, { value: value + value }, { value: value + value + value }] : [];
  },
};
const textarea = create('antdwc-textarea');
textarea.placeholder = 'input here';
textarea.className = 'auto-complete-demo-custom';
auto.append(textarea);
return auto;`,
  render() {
    const auto = create('antdwc-auto-complete');
    auto.styles = {root: {width: '220px'}};
    auto.options = [];
    auto.showSearch = {
      onSearch: (value: string) => {
        auto.options = value
          ? [{value}, {value: value + value}, {value: value + value + value}]
          : [];
      },
    };
    const textarea = create('antdwc-textarea');
    textarea.placeholder = 'input here';
    textarea.className = 'auto-complete-demo-custom';
    auto.append(textarea);
    return auto;
    },
};
