import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

export const nonCaseSensitiveAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'non-case-sensitive',
  title: '不区分大小写',
  description: '通过 showSearch.filterOption 让匹配忽略大小写。',
  code: `const auto = create('antdwc-auto-complete');
auto.styles = { root: { width: '200px' } };
auto.placeholder = 'try to type \`b\`';
auto.options = [{ value: 'Burns Bay Road' }, { value: 'Downing Street' }, { value: 'Wall Street' }];
auto.showSearch = {
  filterOption: (inputValue, option) => (option?.value ?? '').toUpperCase().includes(inputValue.toUpperCase()),
};
return auto;`,
  render() {
    const auto = create('antdwc-auto-complete');
    auto.styles = {root: {width: '200px'}};
    auto.placeholder = 'try to type `b`';
    auto.options = [{value: 'Burns Bay Road'}, {value: 'Downing Street'}, {value: 'Wall Street'}];
    auto.showSearch = {
      filterOption: (inputValue: string, option?: {value?: string}) =>
        (option?.value ?? '').toUpperCase().includes(inputValue.toUpperCase()),
    };
    return auto;
  },
};
