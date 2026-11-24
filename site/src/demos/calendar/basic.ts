import dayjs from 'dayjs';
import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

function calendar() {
  const element = create('antdwc-calendar');
  element.value = dayjs();
  element.addEventListener('antdwc-update-value', event => {
    element.value = (event as CustomEvent).detail;
  });
  element.addEventListener('antdwc-select', event => {
    const detail = (event as CustomEvent).detail;
    console.log('select', detail[0].format('YYYY-MM-DD'), detail[1].source);
  });
  return element;
}

export const basicCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: 'basic',
  title: '基本',
  description: '通用日历面板，支持年/月切换，并通过 update-value 事件保持受控。',
  code: `const calendar = create('antdwc-calendar');
calendar.value = dayjs();
calendar.addEventListener('antdwc-update-value', event => { calendar.value = event.detail; });
calendar.addEventListener('antdwc-select', event => {
  console.log('select', event.detail[0].format('YYYY-MM-DD'), event.detail[1].source);
});
return calendar;`,
  render() {
    return calendar();
  },
};
