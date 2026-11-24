import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

function cardCalendar() {
  const calendar = create('antdwc-calendar');
  calendar.fullscreen = false;
  calendar.styles = {
    root: {
      width: '300px',
      border: '1px solid #d9d9d9',
      borderRadius: '8px',
    },
  };
  calendar.addEventListener('antdwc-panelChange', event => {
    const detail = (event as CustomEvent).detail;
    console.log(detail[0].format('YYYY-MM-DD'), detail[1]);
  });
  return calendar;
}

export const cardCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: 'card',
  title: '卡片模式',
  description: 'fullscreen=false 时日历嵌入卡片容器，并监听 panelChange。',
  code: `const calendar = create('antdwc-calendar');
calendar.fullscreen = false;
calendar.styles = {
  root: { width: '300px', border: '1px solid #d9d9d9', borderRadius: '8px' },
};
calendar.addEventListener('antdwc-panelChange', event => {
  console.log(event.detail[0].format('YYYY-MM-DD'), event.detail[1]);
});
return calendar;`,
  render() {
    return cardCalendar();
  },
};
