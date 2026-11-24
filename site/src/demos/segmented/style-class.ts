import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './segmented-demo.css';

function icon(text: string) {
  const span = create('span');
  Object.assign(span.style, {fontSize: '16px', lineHeight: '1'});
  span.textContent = text;
  return span;
}

const OPTIONS = [
  {label: 'Boost', value: 'boost', icon: icon('➤')},
  {label: 'Stream', value: 'stream', icon: icon('⚡')},
  {label: 'Cloud', value: 'cloud', icon: icon('☁')},
];

function styleClassSegmented() {
  const stack = create('div', element => {
    element.className = 'segmented-demo-stack';
  });

  const objectStyled = create('antdwc-segmented');
  objectStyled.options = OPTIONS;
  objectStyled.classes = {root: 'custom-segmented-root'};
  objectStyled.styles = {root: {padding: '4px', width: '260px'}};

  const functionStyled = create('antdwc-segmented');
  functionStyled.options = OPTIONS;
  functionStyled.classes = {root: 'custom-segmented-root'};
  functionStyled.vertical = true;
  functionStyled.styles = info =>
    info.props.vertical
      ? {
          root: {border: '1px solid #77BEF0', padding: '4px', width: '100px'},
          icon: {color: '#77BEF0'},
          item: {textAlign: 'start'},
        }
      : {};

  stack.append(objectStyled, functionStyled);
  return stack;
}

export const styleClassSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: 'classes / styles 既接受对象也接受函数；函数按 vertical 返回不同的根、图标与项样式。',
  code: `const icon = text => {
  const span = create('span');
  span.style.fontSize = '16px';
  span.style.lineHeight = '1';
  span.textContent = text;
  return span;
};
const options = [
  { label: 'Boost', value: 'boost', icon: icon('➤') },
  { label: 'Stream', value: 'stream', icon: icon('⚡') },
  { label: 'Cloud', value: 'cloud', icon: icon('☁') },
];
const objectStyled = create('antdwc-segmented');
objectStyled.options = options;
objectStyled.classes = { root: 'custom-segmented-root' };
objectStyled.styles = { root: { padding: '4px', width: '260px' } };
const functionStyled = create('antdwc-segmented');
functionStyled.options = options;
functionStyled.classes = { root: 'custom-segmented-root' };
functionStyled.vertical = true;
functionStyled.styles = info => info.props.vertical
  ? {
      root: { border: '1px solid #77BEF0', padding: '4px', width: '100px' },
      icon: { color: '#77BEF0' },
      item: { textAlign: 'start' },
    }
  : {};
const stack = create('div');
stack.className = 'segmented-demo-stack';
stack.append(objectStyled, functionStyled);
return stack;`,
  render() {
    return styleClassSegmented();
  },
};
