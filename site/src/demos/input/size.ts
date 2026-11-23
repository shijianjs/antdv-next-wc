import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './input-demo.css';

const code = [
  "el('antdwc-flex', {vertical: true, gap: 'medium'},",
  "  el('antdwc-input', {size: 'large', placeholder: 'large size'}),",
  "  el('antdwc-input', {placeholder: 'default size'}),",
  "  el('antdwc-input', {size: 'small', placeholder: 'small size'}),",
  ');',
].join('\n');

/** Size is resolved by the wrapped Input; the page adds no height rule. */
export const sizeInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'size',
  title: '三种大小',
  description: 'large / 默认 / small 三种高度全部来自组件本身。',
  code,
  render: () =>
    el(
      'antdwc-flex',
      {vertical: true, gap: 'medium'},
      el('antdwc-input', {size: 'large', placeholder: 'large size', class: 'input-demo-control'}),
      el('antdwc-input', {placeholder: 'default size', class: 'input-demo-control'}),
      el('antdwc-input', {size: 'small', placeholder: 'small size', class: 'input-demo-control'}),
    ),
};
