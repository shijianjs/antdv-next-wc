import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

export const optionsAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'options',
  title: '自定义选项',
  description: '根据输入内容生成自定义的 Option label，输入 @ 后停止建议。',
  code: `const auto = create('antdwc-auto-complete');
auto.styles = { root: { width: '200px' } };
auto.placeholder = 'input here';
auto.options = [];
auto.showSearch = {
  onSearch: value => {
    if (!value || value.includes('@')) {
      auto.options = [];
      return;
    }
    auto.options = ['gmail.com', '163.com', 'qq.com'].map(domain => ({
      label: value + '@' + domain,
      value: value + '@' + domain,
    }));
  },
};
return auto;`,
  render() {
    const auto = create('antdwc-auto-complete');
    auto.styles = {root: {width: '200px'}};
    auto.placeholder = 'input here';
    auto.options = [];
    auto.showSearch = {
      onSearch: (value: string) => {
        if (!value || value.includes('@')) {
          auto.options = [];
          return;
        }
        auto.options = ['gmail.com', '163.com', 'qq.com'].map(domain => ({
          label: `${value}@${domain}`,
          value: `${value}@${domain}`,
        }));
      },
    };
    return auto;
  },
};
