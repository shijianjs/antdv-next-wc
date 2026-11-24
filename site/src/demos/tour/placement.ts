import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './tour-demo.css';

function placementTour() {
  const root = create('div');
  const box = create('div', element => {
    element.className = 'tour-demo-offset';
  });
  const begin = create('antdwc-button');
  begin.type = 'primary';
  begin.append('Begin Tour');
  box.append(begin);

  const tour = create('antdwc-tour');
  tour.open = false;
  tour.steps = [
    {title: 'Center', description: 'Displayed in the center of screen.', target: null},
    {title: 'Right', description: 'On the right of target.', placement: 'right', target: begin},
    {title: 'Top', description: 'On the top of target.', placement: 'top', target: begin},
  ];
  tour.addEventListener('antdwc-update-open', event => {
    tour.open = (event as CustomEvent<boolean>).detail;
  });
  begin.addEventListener('click', () => {
    tour.open = true;
  });

  root.append(box, tour);
  return root;
}

const CODE = `const root = create('div');
const box = create('div');
box.className = 'tour-demo-offset';
const begin = create('antdwc-button');
begin.type = 'primary';
begin.append('Begin Tour');
box.append(begin);
const tour = create('antdwc-tour');
tour.open = false;
tour.steps = [
  { title: 'Center', description: 'Displayed in the center of screen.', target: null },
  { title: 'Right', description: 'On the right of target.', placement: 'right', target: begin },
  { title: 'Top', description: 'On the top of target.', placement: 'top', target: begin },
];
tour.addEventListener('antdwc-update-open', event => { tour.open = event.detail; });
begin.addEventListener('click', () => { tour.open = true; });
root.append(box, tour);
return root;`;

export const placementTourDemo: DemoDefinition = {
  component: 'tour',
  slug: 'placement',
  title: '位置',
  description: '第一步居中，第二步在目标右侧，第三步在目标上方。',
  code: CODE,
  render() {
    return placementTour();
  },
};
