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

function maskTour() {
  const root = create('div');
  const begin = target('Begin Tour', 'primary');
  const row = create('div', element => {
    element.className = 'tour-demo-row';
  });
  const upload = target('Upload');
  const save = target('Save', 'primary');
  const more = target('⋯');
  row.append(upload, save, more);

  const tour = create('antdwc-tour');
  tour.open = false;
  tour.mask = {style: {boxShadow: 'inset 0 0 15px #333'}, color: 'rgba(80, 255, 255, .4)'};
  tour.steps = [
    {title: 'Upload File', description: 'Put your files here.', target: upload, cover: h('img', {src: COVER, alt: 'tour', style: {width: '520px'}})},
    {title: 'Save', description: 'Save your changes.', target: save, mask: {style: {boxShadow: 'inset 0 0 15px #fff'}, color: 'rgba(40, 0, 255, .4)'}},
    {title: 'Other Actions', description: 'Click to see other actions.', target: more, mask: false},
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
const target = (label, type = 'default') => {
  const button = create('antdwc-button');
  button.type = type;
  button.append(label);
  return button;
};
const begin = target('Begin Tour', 'primary');
const row = create('div');
row.className = 'tour-demo-row';
const upload = target('Upload');
const save = target('Save', 'primary');
const more = target('⋯');
row.append(upload, save, more);
const image = h('img', { src: cover, alt: 'tour', style: { width: '520px' } });
const tour = create('antdwc-tour');
tour.open = false;
tour.mask = { style: { boxShadow: 'inset 0 0 15px #333' }, color: 'rgba(80, 255, 255, .4)' };
tour.steps = [
  { title: 'Upload File', description: 'Put your files here.', target: upload, cover: image },
  { title: 'Save', description: 'Save your changes.', target: save, mask: { style: { boxShadow: 'inset 0 0 15px #fff' }, color: 'rgba(40, 0, 255, .4)' } },
  { title: 'Other Actions', description: 'Click to see other actions.', target: more, mask: false },
];
tour.addEventListener('antdwc-update-open', event => { tour.open = event.detail; });
begin.addEventListener('click', () => { tour.open = true; });
root.append(begin, create('antdwc-divider'), row, tour);
return root;`;

export const maskTourDemo: DemoDefinition = {
  component: 'tour',
  slug: 'mask',
  title: '自定义遮罩样式',
  description: '全局遮罩带内阴影与青色，第二步换成紫色，第三步关闭遮罩。',
  code: CODE,
  render() {
    return maskTour();
  },
};
