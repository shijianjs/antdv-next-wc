import {h} from 'vue';
import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './tour-demo.css';

const COVER = 'https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png';

function semanticTour() {
  const root = create('div');
  const row = create('div', element => {
    element.className = 'tour-demo-row';
  });
  const upload = create('antdwc-button');
  upload.type = 'primary';
  upload.append('Upload');
  const save = create('antdwc-button');
  save.append('Save');
  row.append(upload, save);

  const tour = create('antdwc-tour');
  tour.open = false;
  tour.steps = [
    {title: 'Upload File', description: 'Put your files here.', target: upload, cover: h('img', {src: COVER, alt: 'tour', style: {width: '520px'}})},
    {title: 'Save', description: 'Save your changes.', target: save},
  ];
  tour.classes = {
    root: 'tour-semantic-root',
    cover: 'tour-semantic-cover',
    mask: 'tour-semantic-mask',
    section: 'tour-semantic-section',
    footer: 'tour-semantic-footer',
    actions: 'tour-semantic-actions',
    indicator: 'tour-semantic-indicator',
    indicators: 'tour-semantic-indicators',
    header: 'tour-semantic-header',
    title: 'tour-semantic-title',
    description: 'tour-semantic-description',
    close: 'tour-semantic-close',
  };
  tour.styles = {
    section: {border: '1px solid rgb(64, 150, 255)'},
    title: {color: 'rgb(64, 150, 255)'},
    description: {color: 'rgb(89, 89, 89)'},
  };
  const open = create('antdwc-button');
  open.type = 'primary';
  open.append('Open Tour');
  tour.addEventListener('antdwc-update-open', event => {
    tour.open = (event as CustomEvent<boolean>).detail;
  });
  open.addEventListener('click', () => {
    tour.open = true;
  });

  root.append(row, create('antdwc-divider'), open, tour);
  return root;
}

const CODE = `const cover = 'https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png';
const root = create('div');
const row = create('div');
row.className = 'tour-demo-row';
const upload = create('antdwc-button');
upload.type = 'primary';
upload.append('Upload');
const save = create('antdwc-button');
save.append('Save');
row.append(upload, save);
const tour = create('antdwc-tour');
tour.open = false;
tour.steps = [
  { title: 'Upload File', description: 'Put your files here.', target: upload, cover: h('img', { src: cover, alt: 'tour', style: { width: '520px' } }) },
  { title: 'Save', description: 'Save your changes.', target: save },
];
tour.classes = {
  root: 'tour-semantic-root',
  cover: 'tour-semantic-cover',
  mask: 'tour-semantic-mask',
  section: 'tour-semantic-section',
  footer: 'tour-semantic-footer',
  actions: 'tour-semantic-actions',
  indicator: 'tour-semantic-indicator',
  indicators: 'tour-semantic-indicators',
  header: 'tour-semantic-header',
  title: 'tour-semantic-title',
  description: 'tour-semantic-description',
  close: 'tour-semantic-close',
};
tour.styles = {
  section: { border: '1px solid rgb(64, 150, 255)' },
  title: { color: 'rgb(64, 150, 255)' },
  description: { color: 'rgb(89, 89, 89)' },
};
tour.addEventListener('antdwc-update-open', event => { tour.open = event.detail; });
const open = create('antdwc-button');
open.type = 'primary';
open.append('Open Tour');
open.addEventListener('click', () => { tour.open = true; });
root.append(row, create('antdwc-divider'), open, tour);
return root;`;

export const semanticTourDemo: DemoDefinition = {
  component: 'tour',
  slug: '_semantic',
  title: '语义化结构',
  description: '打开状态下给 root / cover / mask / section / footer / actions / 指示器 / header / title / description / close 全部挂语义类。',
  code: CODE,
  render() {
    return semanticTour();
  },
};
