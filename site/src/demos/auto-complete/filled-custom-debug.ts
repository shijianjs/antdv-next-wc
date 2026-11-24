import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

const options = [{value: 'Burnaby'}, {value: 'Seattle'}, {value: 'Los Angeles'}];

export const filledCustomDebugAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'filled-custom-debug',
  title: '填充形态自定义输入 Debug',
  description: 'Form 容器不承载 filled 形态，AutoComplete 与 Textarea 显式带 variant 来模拟 Form 内的填充输入。',
  code: `const form = create('antdwc-form');
form.layout = 'vertical';
form.className = 'auto-complete-demo-form';
const first = create('antdwc-form-item');
first.label = 'AutoComplete TextArea';
first.layout = 'vertical';
const auto = create('antdwc-auto-complete');
auto.variant = 'filled';
auto.options = [{ value: 'Burnaby' }, { value: 'Seattle' }];
const textarea = create('antdwc-textarea');
textarea.variant = 'filled';
textarea.placeholder = 'Custom TextArea';
auto.append(textarea);
first.append(auto);
const second = create('antdwc-form-item');
second.label = 'Input TextArea';
second.layout = 'vertical';
const compare = create('antdwc-textarea');
compare.variant = 'filled';
compare.placeholder = 'Compare TextArea';
second.append(compare);
form.append(first, second);
return form;`,
  render() {
    const form = create('antdwc-form');
    form.layout = 'vertical';
        form.className = 'auto-complete-demo-form';

    const first = create('antdwc-form-item');
    first.label = 'AutoComplete TextArea';
    first.layout = 'vertical';
    const auto = create('antdwc-auto-complete');
    auto.variant = 'filled';
    auto.options = options;
    const textarea = create('antdwc-textarea');
    textarea.variant = 'filled';
    textarea.placeholder = 'Custom TextArea';
    auto.append(textarea);
    first.append(auto);

    const second = create('antdwc-form-item');
    second.label = 'Input TextArea';
    second.layout = 'vertical';
    const compare = create('antdwc-textarea');
    compare.variant = 'filled';
    compare.placeholder = 'Compare TextArea';
    second.append(compare);
    form.append(first, second);
    return form;
  },
};
