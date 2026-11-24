import dayjs from 'dayjs';
import {create, slot} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

function selectedCalendar() {
  const stack = create('div', element => {
    element.className = 'calendar-demo-select';
  });
  const title = create('span');
  const alert = create('antdwc-alert', element => {
    element.type = 'info';
    element.showIcon = true;
  });
  alert.append(slot('title', title));
  const calendar = create('antdwc-calendar');
  let selected = dayjs('2017-01-25T00:00:00Z');
  const show = () => {
    title.textContent = `You selected date: ${selected.format('YYYY-MM-DD')}`;
  };
  show();
  calendar.value = selected;
  calendar.addEventListener('antdwc-update-value', event => {
    calendar.value = (event as CustomEvent).detail;
  });
  calendar.addEventListener('antdwc-select', event => {
    selected = (event as CustomEvent).detail[0];
    show();
  });
  stack.append(alert, calendar);
  return stack;
}

export const selectCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: 'select',
  title: '选择功能',
  description: '点击日期后通过 select 事件更新 Alert 中的选中日期。',
  code: `const stack = create('div');
const title = create('span');
const alert = create('antdwc-alert');
alert.type = 'info';
alert.showIcon = true;
alert.append(slot('title', title));
const calendar = create('antdwc-calendar');
let selected = dayjs('2017-01-25T00:00:00Z');
const show = () => { title.textContent = 'You selected date: ' + selected.format('YYYY-MM-DD'); };
show();
calendar.value = selected;
calendar.addEventListener('antdwc-update-value', event => { calendar.value = event.detail; });
calendar.addEventListener('antdwc-select', event => {
  selected = event.detail[0];
  show();
});
stack.append(alert, calendar);
return stack;`,
  render() {
    return selectedCalendar();
  },
};
