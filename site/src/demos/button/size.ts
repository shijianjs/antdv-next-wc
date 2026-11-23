import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

const sizes = ['large', 'medium', 'small'] as const;

const code = [
  "const group = el('antdwc-radio-group', {",
  "  value: 'large',",
  "  options: [{value: 'large', label: 'Large'}, {value: 'medium', label: 'Default'}, {value: 'small', label: 'Small'}],",
  '});',
  "group.addEventListener('antdwc-update-value', event => {",
  '  const size = event.detail;',
  "  for (const button of buttons) button.setAttribute('size', size);",
  '});',
].join('\n');

/** Radio group drives three buttons; this is the event/property path, not v-model. */
export const sizeDemo: DemoDefinition = {
  component: 'button',
  slug: 'size',
  title: '按钮尺寸',
  description: 'antdwc-radio-group 的 antdwc-update-value 驱动按钮 size attribute。',
  code,
  render: () => {
    const buttons = [
      el('antdwc-button', {type: 'primary', size: 'large'}, 'Primary'),
      el('antdwc-button', {size: 'large'}, 'Default'),
      el('antdwc-button', {type: 'dashed', size: 'large'}, 'Dashed'),
      el('antdwc-button', {type: 'link', size: 'large'}, 'Link'),
    ];
    const group = el('antdwc-radio-group', {
      value: 'large',
      options: sizes.map(size => ({value: size, label: size === 'medium' ? 'Default' : size})),
    });
    group.addEventListener('antdwc-update-value', event => {
      const size = (event as CustomEvent<string>).detail;
      for (const button of buttons) button.setAttribute('size', size);
    });
    return el(
      'antdwc-flex',
      {vertical: true, gap: 'medium'},
      group,
      el('antdwc-divider', {titlePlacement: 'start', plain: true}, 'Preview'),
      el('antdwc-flex', {gap: 'small', wrap: true}, ...buttons),
    );
  },
};
