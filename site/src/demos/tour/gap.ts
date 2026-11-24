import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './tour-demo.css';

function target(label: string, type: 'primary' | 'default' = 'default') {
  const button = create('antdwc-button');
  button.type = type;
  button.append(label);
  return button;
}

function gapTour() {
  const root = create('div');
  const targetBox = create('div');
  const begin = target('Begin Tour', 'primary');
  targetBox.append(begin);

  const controls = create('div', element => {
    element.className = 'tour-demo-gap';
  });
  let radius = 8;
  let offset = 2;
  let offsetX = 2;
  let offsetY = 2;
  let individual = true;

  const tour = create('antdwc-tour');
  tour.open = false;
  tour.steps = [{title: 'Upload File', description: 'Put your files here.', target: targetBox}];

  const apply = () => {
    tour.gap = individual
      ? {radius, offset: [offsetX, offsetY]}
      : {radius, offset};
  };
  apply();

  const slider = (label: string, value: number, max: number, onChange: (next: number) => void) => {
    const row = create('div', element => {
      element.className = 'tour-demo-gap-row';
    });
    const name = create('span', element => {
      element.className = 'tour-demo-gap-label';
    });
    name.append(label);
    const control = create('antdwc-slider');
    control.className = 'tour-demo-gap-slider';
    control.value = value;
    control.max = max;
    control.addEventListener('antdwc-update-value', event => {
      onChange(Number((event as CustomEvent).detail));
      apply();
    });
    row.append(name, control);
    return row;
  };

  controls.append(
    slider('Radius', radius, 100, next => {
      radius = next;
    }),
    slider('Offset', offset, 50, next => {
      offset = next;
      individual = false;
    }),
    slider('Horizontal offset', offsetX, 50, next => {
      offsetX = next;
      individual = true;
    }),
    slider('Vertical offset', offsetY, 50, next => {
      offsetY = next;
      individual = true;
    }),
  );

  tour.addEventListener('antdwc-update-open', event => {
    tour.open = (event as CustomEvent<boolean>).detail;
  });
  begin.addEventListener('click', () => {
    tour.open = true;
  });

  root.append(targetBox, controls, tour);
  return root;
}

const CODE = `const root = create('div');
const targetBox = create('div');
const begin = create('antdwc-button');
begin.type = 'primary';
begin.append('Begin Tour');
targetBox.append(begin);
const controls = create('div');
controls.className = 'tour-demo-gap';
let radius = 8;
let offset = 2;
let offsetX = 2;
let offsetY = 2;
let individual = true;
const tour = create('antdwc-tour');
tour.open = false;
tour.steps = [{ title: 'Upload File', description: 'Put your files here.', target: targetBox }];
const apply = () => {
  tour.gap = individual
    ? { radius, offset: [offsetX, offsetY] }
    : { radius, offset };
};
apply();
const slider = (label, value, max, onChange) => {
  const row = create('div');
  row.className = 'tour-demo-gap-row';
  const name = create('span');
  name.className = 'tour-demo-gap-label';
  name.append(label);
  const control = create('antdwc-slider');
  control.className = 'tour-demo-gap-slider';
  control.value = value;
  control.max = max;
  control.addEventListener('antdwc-update-value', event => {
    onChange(Number(event.detail));
    apply();
  });
  row.append(name, control);
  return row;
};
controls.append(
  slider('Radius', radius, 100, next => { radius = next; }),
  slider('Offset', offset, 50, next => { offset = next; individual = false; }),
  slider('Horizontal offset', offsetX, 50, next => { offsetX = next; individual = true; }),
  slider('Vertical offset', offsetY, 50, next => { offsetY = next; individual = true; }),
);
tour.addEventListener('antdwc-update-open', event => { tour.open = event.detail; });
begin.addEventListener('click', () => { tour.open = true; });
root.append(targetBox, controls, tour);
return root;`;

export const gapTourDemo: DemoDefinition = {
  component: 'tour',
  slug: 'gap',
  title: '高亮区域边距',
  description: '用 4 个 Slider 调整高亮区域的圆角与整体 / 水平 / 垂直边距。',
  code: CODE,
  render() {
    return gapTour();
  },
};
