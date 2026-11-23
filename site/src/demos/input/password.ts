import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './input-demo.css';

const code = [
  "el('antdwc-flex', {vertical: true, gap: 'small'},",
  "  el('antdwc-input-password', {placeholder: 'input password'}),",
  "  el('antdwc-input-password', {placeholder: 'disabled input password', disabled: true}),",
  ');',
].join('\n');

/** Password is its own tag; visibility toggle stays inside the wrapped component. */
export const passwordInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'password-input',
  title: '密码框',
  description: '密码可见性切换由组件内部处理，宿主只给 placeholder 和 disabled。',
  code,
  render: () =>
    el(
      'antdwc-flex',
      {vertical: true, gap: 'small'},
      el('antdwc-input-password', {placeholder: 'input password', class: 'input-demo-control'}),
      el('antdwc-input-password', {
        placeholder: 'disabled input password',
        disabled: true,
        class: 'input-demo-control',
      }),
    ),
};
