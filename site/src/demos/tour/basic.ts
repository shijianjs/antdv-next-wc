import {h} from 'vue';
import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './tour-demo.css';

const COVER = 'https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png';

function target(label: string, type: 'primary' | 'default' = 'default') {
  const button = create('antdwc-button');
  button.type = type;
  button.append(label);
  return button;
}

function basicTour() {
  const root = create('div');
  const row = create('div', element => {
    element.className = 'tour-demo-row';
  });
  const begin = target('Begin Tour', 'primary');
  const upload = target('Upload');
  const save = target('Save', 'primary');
  const more = target('⋯');
  row.append(upload, save, more);

  const tour = create('antdwc-tour');
  tour.open = false;
  tour.steps = [
    {title: 'Upload File', description: 'Put your files here.', target: upload, cover: h('img', {src: COVER, alt: 'tour', style: {width: '520px'}})},
    {title: 'Save', description: 'Save your changes.', target: save},
    {title: 'Other Actions', description: 'Click to see other actions.', target: more},
  ];
  tour.addEventListener('antdwc-update-open', event => {
    tour.open = (event as CustomEvent<boolean>).detail;
  });
  begin.addEventListener('click', () => {
    tour.open = true;
  });

  root.append(begin, create('antdwc-divider'), row, tour);
  return root;
}

const CODE = `const cover = 'https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png';
const root = create('div');
const row = create('div');
row.className = 'tour-demo-row';
const target = (label, type = 'default') => {
  const button = create('antdwc-button');
  button.type = type;
  button.append(label);
  return button;
};
const begin = target('Begin Tour', 'primary');
const upload = target('Upload');
const save = target('Save', 'primary');
const more = target('⋯');
row.append(upload, save, more);
const tour = create('antdwc-tour');
tour.open = false;
tour.steps = [
  { title: 'Upload File', description: 'Put your files here.', target: upload, cover: h('img', { src: cover, alt: 'tour', style: { width: '520px' } }) },
  { title: 'Save', description: 'Save your changes.', target: save },
  { title: 'Other Actions', description: 'Click to see other actions.', target: more },
];
tour.addEventListener('antdwc-update-open', event => {
  tour.open = event.detail;
});
begin.addEventListener('click', () => {
  tour.open = true;
});
root.append(begin, create('antdwc-divider'), row, tour);
return root;`;

export const basicTourDemo: DemoDefinition = {
  component: 'tour',
  slug: 'basic',
  title: '基本',
  description: '三步引导绑定三个按钮，第一步带封面；点 Begin Tour 打开。',
  code: CODE,
  render() {
    return basicTour();
  },
};
