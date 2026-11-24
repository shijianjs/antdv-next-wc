import {create, slot} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

export const semanticAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: '_semantic',
  title: '语义 DOM',
  description: '通过 styles 标注 root、prefix、input、placeholder、content、clear 与 popup 的语义结构。',
  code: `const auto = create('antdwc-auto-complete');
auto.append(slot('prefix', 'prefix'));
auto.value = 'aojunhao123';
auto.placeholder = 'input here';
auto.allowClear = true;
auto.open = true;
auto.options = [
  { value: 'aojunhao123', label: 'aojunhao123' },
  { value: 'thinkasany', label: 'thinkasany' },
  { value: 'meet-student', label: 'meet-student' },
];
auto.styles = {
  root: { width: '200px', backgroundColor: 'rgb(230, 244, 255)' },
  prefix: { color: 'rgb(9, 88, 217)' },
  input: { backgroundColor: 'rgb(246, 255, 237)' },
  placeholder: { color: 'rgb(105, 111, 199)' },
  content: { color: 'rgb(167, 170, 225)' },
  clear: { opacity: 1, color: 'rgb(249, 240, 255)' },
  popup: {
    root: { border: '1px dashed rgb(145, 202, 255)' },
    list: { backgroundColor: 'rgb(249, 240, 255)' },
    listItem: { color: 'rgb(167, 170, 225)' },
  },
};
return auto;`,
  render() {
    const auto = create('antdwc-auto-complete');
    auto.append(slot('prefix', 'prefix'));
    auto.value = 'aojunhao123';
    auto.placeholder = 'input here';
    auto.allowClear = true;
    auto.open = true;
    auto.options = [
      {value: 'aojunhao123', label: 'aojunhao123'},
      {value: 'thinkasany', label: 'thinkasany'},
      {value: 'meet-student', label: 'meet-student'},
    ];
    auto.styles = {
      root: {width: '200px', backgroundColor: 'rgb(230, 244, 255)'},
      prefix: {color: 'rgb(9, 88, 217)'},
      input: {backgroundColor: 'rgb(246, 255, 237)'},
      placeholder: {color: 'rgb(105, 111, 199)'},
      content: {color: 'rgb(167, 170, 225)'},
      clear: {opacity: 1, color: 'rgb(249, 240, 255)'},
      popup: {
        root: {border: '1px dashed rgb(145, 202, 255)'},
        list: {backgroundColor: 'rgb(249, 240, 255)'},
        listItem: {color: 'rgb(167, 170, 225)'},
      },
    };
    const stage = create('div', element => { element.className = 'auto-complete-demo-semantic' });
    stage.append(auto);
    return stage;
  },
};
