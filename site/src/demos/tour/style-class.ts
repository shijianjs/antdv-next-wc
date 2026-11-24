import {h} from 'vue';
import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './tour-demo.css';

const COVER = 'https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png';
const BUTTON_PROPS = {
  nextButtonProps: {style: {border: '1px solid #CDC1FF', color: '#CDC1FF'}},
  prevButtonProps: {style: {backgroundColor: '#CDC1FF', color: '#fff'}},
};

function target(label: string, type: 'primary' | 'default' | 'dashed' = 'default') {
  const button = create('antdwc-button');
  button.type = type;
  button.append(label);
  return button;
}

function styleClassTour() {
  const root = create('div', element => {
    element.className = 'tour-demo-gap';
  });
  const actions = create('div', element => {
    element.className = 'tour-demo-row';
  });
  const openObject = target('Begin Tour Object', 'primary');
  const openFunction = target('Begin Tour Function', 'primary');
  actions.append(openObject, openFunction);

  const targets = create('div', element => {
    element.className = 'tour-demo-row';
  });
  const upload = target('Upload', 'primary');
  const save = target('Save');
  const more = target('Other Actions', 'dashed');
  targets.append(upload, save, more);

  const steps = [
    {title: 'Upload File', description: 'Put your files here.', cover: h('img', {src: COVER, alt: 'tour', style: {width: '520px'}}), target: upload, prevButtonProps: {}},
    {title: 'Save', description: 'Save your changes.', target: save},
    {title: 'Other Actions', description: 'Click to see other actions.', target: more},
  ];

  const objectTour = create('antdwc-tour');
  objectTour.open = false;
  objectTour.steps = steps;
  objectTour.classes = {root: 'custom-tour-root', section: 'custom-tour-section'};
  objectTour.styles = {
    mask: {backgroundColor: 'rgba(0, 0, 0, 0.3)'},
    section: {boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)', border: '2px solid #4096ff'},
    cover: {borderRadius: '12px 12px 0 0'},
  };
  objectTour.arrow = false;

  const functionTour = create('antdwc-tour');
  functionTour.open = false;
  functionTour.steps = steps.map(step => ({...step, ...BUTTON_PROPS}));
  functionTour.type = 'primary';
  functionTour.classes = {root: 'custom-tour-root', section: 'custom-tour-section'};
  functionTour.styles = info =>
    info.props.type === 'primary'
      ? {
          mask: {backgroundColor: 'rgba(0, 0, 0, 0.3)'},
          section: {backgroundColor: 'rgba(205, 193, 255, 0.8)', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'},
          cover: {borderRadius: '12px 12px 0 0'},
        }
      : {};
  functionTour.arrow = false;

  for (const tour of [objectTour, functionTour]) {
    tour.addEventListener('antdwc-update-open', event => {
      tour.open = (event as CustomEvent<boolean>).detail;
    });
  }
  openObject.addEventListener('click', () => {
    objectTour.open = true;
  });
  openFunction.addEventListener('click', () => {
    functionTour.open = true;
  });

  root.append(actions, create('antdwc-divider'), objectTour, functionTour, targets);
  return root;
}

const CODE = `const cover = 'https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png';
const buttonProps = {
  nextButtonProps: { style: { border: '1px solid #CDC1FF', color: '#CDC1FF' } },
  prevButtonProps: { style: { backgroundColor: '#CDC1FF', color: '#fff' } },
};
const root = create('div');
root.className = 'tour-demo-gap';
const actions = create('div');
actions.className = 'tour-demo-row';
const target = (label, type = 'default') => {
  const button = create('antdwc-button');
  button.type = type;
  button.append(label);
  return button;
};
const openObject = target('Begin Tour Object', 'primary');
const openFunction = target('Begin Tour Function', 'primary');
actions.append(openObject, openFunction);
const targets = create('div');
targets.className = 'tour-demo-row';
const upload = target('Upload', 'primary');
const save = target('Save');
const more = target('Other Actions', 'dashed');
targets.append(upload, save, more);
const steps = [
  { title: 'Upload File', description: 'Put your files here.', cover: h('img', { src: cover, alt: 'tour', style: { width: '520px' } }), target: upload, prevButtonProps: {} },
  { title: 'Save', description: 'Save your changes.', target: save },
  { title: 'Other Actions', description: 'Click to see other actions.', target: more },
];
const objectTour = create('antdwc-tour');
objectTour.open = false;
objectTour.steps = steps;
objectTour.classes = { root: 'custom-tour-root', section: 'custom-tour-section' };
objectTour.styles = {
  mask: { backgroundColor: 'rgba(0, 0, 0, 0.3)' },
  section: { boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)', border: '2px solid #4096ff' },
  cover: { borderRadius: '12px 12px 0 0' },
};
objectTour.arrow = false;
const functionTour = create('antdwc-tour');
functionTour.open = false;
functionTour.steps = steps.map(step => ({ ...step, ...buttonProps }));
functionTour.type = 'primary';
functionTour.classes = { root: 'custom-tour-root', section: 'custom-tour-section' };
functionTour.styles = info => info.props.type === 'primary'
  ? {
      mask: { backgroundColor: 'rgba(0, 0, 0, 0.3)' },
      section: { backgroundColor: 'rgba(205, 193, 255, 0.8)', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)' },
      cover: { borderRadius: '12px 12px 0 0' },
    }
  : {};
functionTour.arrow = false;
for (const tour of [objectTour, functionTour]) {
  tour.addEventListener('antdwc-update-open', event => { tour.open = event.detail; });
}
openObject.addEventListener('click', () => { objectTour.open = true; });
openFunction.addEventListener('click', () => { functionTour.open = true; });
root.append(actions, create('antdwc-divider'), objectTour, functionTour, targets);
return root;`;

export const styleClassTourDemo: DemoDefinition = {
  component: 'tour',
  slug: 'style-class',
  title: '自定义语义结构样式',
  description: '对象 styles 给第一步加蓝色边框；函数 styles 按 type=primary 给整个面板换紫色背景。',
  code: CODE,
  render() {
    return styleClassTour();
  },
};
