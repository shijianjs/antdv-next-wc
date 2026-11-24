import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function disabledSegmented() {
  const stack = create('div');
  const all = create('antdwc-segmented');
  all.options = ['Map', 'Transit', 'Satellite'];
  all.value = 'Map';
  all.disabled = true;

  const partial = create('antdwc-segmented');
  partial.options = [
    'Daily',
    {label: 'Weekly', value: 'Weekly', disabled: true},
    'Monthly',
    {label: 'Quarterly', value: 'Quarterly', disabled: true},
    'Yearly',
  ];
  partial.value = 'Daily';
  partial.addEventListener('antdwc-update-value', event => {
    partial.value = (event as CustomEvent).detail;
  });

  stack.append(all, create('br'), create('br'), partial);
  return stack;
}

export const disabledSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'disabled',
  title: '不可用',
  description: '整体 disabled，以及只禁用 Weekly / Quarterly 两个选项。',
  code: `const stack = create('div');
const all = create('antdwc-segmented');
all.options = ['Map', 'Transit', 'Satellite'];
all.value = 'Map';
all.disabled = true;
const partial = create('antdwc-segmented');
partial.options = [
  'Daily',
  { label: 'Weekly', value: 'Weekly', disabled: true },
  'Monthly',
  { label: 'Quarterly', value: 'Quarterly', disabled: true },
  'Yearly',
];
partial.value = 'Daily';
partial.addEventListener('antdwc-update-value', event => {
  partial.value = event.detail;
});
stack.append(all, create('br'), create('br'), partial);
return stack;`,
  render() {
    return disabledSegmented();
  },
};
