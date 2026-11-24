import {h} from 'vue';
import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './tour-demo.css';

function target(label: string, type: 'primary' | 'default' = 'default') {
  const button = create('antdwc-button');
  button.type = type;
  button.append(label);
  return button;
}

function actionsTour() {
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
  tour.steps = [
    {title: 'Upload File', description: 'Put your files here.', target: upload},
    {title: 'Save', description: 'Save your changes.', target: save},
    {title: 'Other Actions', description: 'Click to see other actions.', target: more},
  ];
  tour.actionsRender = (originNode, info) => {
    if (info.current === info.total - 1) return originNode;
    const skip = h('antdwc-button', {size: 'small', onClick: () => {
      tour.open = false;
    }}, 'Skip');
    return [skip, ...(Array.isArray(originNode) ? originNode : [originNode])];
  };
  tour.addEventListener('antdwc-update-open', event => {
    tour.open = (event as CustomEvent<boolean>).detail;
  });
  begin.addEventListener('click', () => {
    tour.open = true;
  });

  root.append(begin, create('antdwc-divider'), row, tour);
  return root;
}

const CODE = `const root = create('div');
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
const tour = create('antdwc-tour');
tour.open = false;
tour.steps = [
  { title: 'Upload File', description: 'Put your files here.', target: upload },
  { title: 'Save', description: 'Save your changes.', target: save },
  { title: 'Other Actions', description: 'Click to see other actions.', target: more },
];
tour.actionsRender = (originNode, info) => {
  if (info.current === info.total - 1) return originNode;
  const skip = h('antdwc-button', { size: 'small', onClick: () => { tour.open = false; } }, 'Skip');
  return [skip, ...(Array.isArray(originNode) ? originNode : [originNode])];
};
tour.addEventListener('antdwc-update-open', event => {
  tour.open = event.detail;
});
begin.addEventListener('click', () => { tour.open = true; });
root.append(begin, create('antdwc-divider'), row, tour);
return root;`;

export const actionsTourDemo: DemoDefinition = {
  component: 'tour',
  slug: 'actions-render',
  title: '自定义操作按钮',
  description: 'actionsRender 在非最后一步插入 Skip 按钮；按钮用 h() 建 VNode，才能保留点击事件。',
  code: CODE,
  render() {
    return actionsTour();
  },
};
