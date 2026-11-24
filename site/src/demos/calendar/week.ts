import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

function weekCalendar() {
  const stack = create('div', element => {
    element.className = 'calendar-demo-stack';
  });
  const full = create('antdwc-calendar');
  full.fullscreen = true;
  full.showWeek = true;
  const card = create('antdwc-calendar');
  card.fullscreen = false;
  card.showWeek = true;
  card.styles = {root: {width: '300px'}};
  stack.append(full, card);
  return stack;
}

export const weekCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: 'week',
  title: '周数',
  description: 'showWeek 在全屏和卡片模式下都会在左侧增加周数列。',
  code: `const stack = create('div');
const full = create('antdwc-calendar');
full.fullscreen = true;
full.showWeek = true;
const card = create('antdwc-calendar');
card.fullscreen = false;
card.showWeek = true;
card.styles = { root: { width: '300px' } };
stack.append(full, card);
return stack;`,
  render() {
    return weekCalendar();
  },
};
