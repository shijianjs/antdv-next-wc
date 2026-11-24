import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

export const disabledCustomDebugAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'disabled-custom-debug',
  title: '禁用自定义输入 Debug',
  description: '禁用态下 input、自定义 textarea 与 select 的边框、底色和文字颜色保持一致。',
  code: `const row = create('div', element => { element.className = 'auto-complete-demo-row' });
const input = create('antdwc-input');
input.disabled = true;
input.placeholder = 'Regular Input';
input.styles = { root: { width: '200px' } };
const auto = create('antdwc-auto-complete');
auto.disabled = true;
auto.styles = { root: { width: '200px' } };
const textarea = create('antdwc-textarea');
textarea.disabled = true;
auto.append(textarea);
const select = create('antdwc-select');
select.disabled = true;
select.options = [];
select.styles = { root: { width: '200px' } };
row.append(input, auto, select);
return row;`,
  render() {
    const row = create('div', element => { element.className = 'auto-complete-demo-row'; });
    const input = create('antdwc-input');
    input.disabled = true;
    input.placeholder = 'Regular Input';
    input.styles = {root: {width: '200px'}};
    const auto = create('antdwc-auto-complete');
    auto.disabled = true;
    auto.styles = {root: {width: '200px'}};
    const textarea = create('antdwc-textarea');
    textarea.disabled = true;
    auto.append(textarea);
    const select = create('antdwc-select');
    select.disabled = true;
    select.options = [];
    select.styles = {root: {width: '200px'}};
    row.append(input, auto, select);
    return row;
  },
};
