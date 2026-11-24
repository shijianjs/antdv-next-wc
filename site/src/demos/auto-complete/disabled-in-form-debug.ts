import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

const options = [{value: 'Disabled Value'}];

function disabledAuto() {
  const auto = create('antdwc-auto-complete');
  auto.disabled = true;
  auto.value = 'Disabled Value';
  auto.options = options;
  return auto;
}

export const disabledInFormDebugAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'disabled-in-form-debug',
  title: 'Form 中禁用态 Debug',
  description: 'Form 容器不提供 disabled 级联，demo 显式把子 AutoComplete 设为 disabled；两行都由 ant-select-disabled 给出禁用背景与光标。',
  code: `const stack = create('div');
const form = create('antdwc-form');
form.className = 'auto-complete-demo-form-small';
const item = create('antdwc-form-item');
item.label = 'Form disabled';
item.layout = 'vertical';
const inForm = create('antdwc-auto-complete');
inForm.disabled = true;
inForm.value = 'Disabled Value';
inForm.options = [{ value: 'Disabled Value' }];
item.append(inForm);
form.append(item);
const direct = create('antdwc-auto-complete');
direct.disabled = true;
direct.value = 'Disabled Value';
direct.options = [{ value: 'Disabled Value' }];
stack.append(form, direct);
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'auto-complete-demo-stack'; });
    const form = create('antdwc-form');
        form.className = 'auto-complete-demo-form-small';
    const item = create('antdwc-form-item');
    item.label = 'Form disabled';
    item.layout = 'vertical';
    item.append(disabledAuto());
    form.append(item);
    stack.append(form, disabledAuto());
    return stack;
  },
};
