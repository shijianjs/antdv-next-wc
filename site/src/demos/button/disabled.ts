import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

const groups = [
  {type: 'primary', label: 'Primary'},
  {type: 'default', label: 'Default'},
  {type: 'dashed', label: 'Dashed'},
  {type: 'text', label: 'Text'},
  {type: 'link', label: 'Link'},
  {type: 'primary', label: 'Danger', danger: true},
] as const;

function disabledRow(type: string, label: string, danger = false): HTMLElement {
  return el(
    'antdwc-flex',
    {gap: 'small', wrap: true},
    el('antdwc-button', {type, danger}, label),
    el('antdwc-button', {type, danger, disabled: true}, `${label} (disabled)`),
  );
}

const code = [
  "const row = (type, label) => el('antdwc-flex', {gap: 'small'},",
  "  el('antdwc-button', {type}, label),",
  "  el('antdwc-button', {type, disabled: true}, label + ' (disabled)'),",
  ');',
].join('\n');

/** Disabled is one boolean attribute; styling comes from the wrapped component. */
export const disabledDemo: DemoDefinition = {
  component: 'button',
  slug: 'disabled',
  title: '不可用状态',
  description: 'disabled 是布尔 attribute，包装层不额外补任何样式。',
  code,
  render: () =>
    el(
      'antdwc-flex',
      {vertical: true, gap: 'small'},
      ...groups.map(group => disabledRow(group.type, group.label, 'danger' in group ? group.danger : false)),
    ),
};
