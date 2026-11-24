import type {Dayjs} from 'dayjs';
import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

type EventStatus = 'warning' | 'success' | 'error';
const eventColor: Record<EventStatus, string> = {
  warning: '#faad14',
  success: '#52c41a',
  error: '#ff4d4f',
};

function listData(date: Dayjs): Array<{type: EventStatus; content: string}> {
  switch (date.date()) {
    case 8:
      return [
        {type: 'warning', content: 'This is warning event.'},
        {type: 'success', content: 'This is usual event.'},
      ];
    case 10:
      return [
        {type: 'warning', content: 'This is warning event.'},
        {type: 'success', content: 'This is usual event.'},
        {type: 'error', content: 'This is error event.'},
      ];
    case 15:
      return [
        {type: 'warning', content: 'This is warning event'},
        {type: 'success', content: 'This is very long usual event......'},
        {type: 'error', content: 'This is error event 1.'},
        {type: 'error', content: 'This is error event 2.'},
        {type: 'error', content: 'This is error event 3.'},
        {type: 'error', content: 'This is error event 4.'},
      ];
    default:
      return [];
  }
}

function eventList(date: Dayjs): HTMLElement {
  const list = create('ul');
  Object.assign(list.style, {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    width: '100%',
    margin: '0',
    padding: '0',
    listStyle: 'none',
    overflow: 'hidden',
  });
  for (const item of listData(date)) {
    const row = create('li');
    Object.assign(row.style, {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      overflow: 'hidden',
    });
    const dot = create('span');
    Object.assign(dot.style, {
      flex: 'none',
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      backgroundColor: eventColor[item.type],
    });
    const text = create('span');
    Object.assign(text.style, {
      overflow: 'hidden',
      fontSize: '12px',
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
    });
    text.append(item.content);
    row.append(dot, text);
    list.append(row);
  }
  return list;
}

function monthCount(date: Dayjs): HTMLElement | null {
  if (date.month() !== 8) return null;
  const box = create('div');
  Object.assign(box.style, {textAlign: 'center'});
  const number = create('div');
  Object.assign(number.style, {fontSize: '28px'});
  number.append('1394');
  const label = create('span');
  label.append('Backlog number');
  box.append(number, label);
  return box;
}

function noticeCalendar() {
  const calendar = create('antdwc-calendar');
  calendar.value = undefined;
  calendar.cellRender = (date: Dayjs, info: {type: 'date' | 'month'}) => {
    if (info.type === 'date') return eventList(date);
    if (info.type === 'month') return monthCount(date);
    return null;
  };
  return calendar;
}

export const noticeCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: 'notice-calendar',
  title: '通知事项日历',
  description: '用 cellRender 按日期渲染通知列表，月视图额外显示 Backlog 数量。',
  code: `const getListData = value => {
  if (value.date() === 8) return [
    { type: 'warning', content: 'This is warning event.' },
    { type: 'success', content: 'This is usual event.' },
  ];
  if (value.date() === 10) return [
    { type: 'warning', content: 'This is warning event.' },
    { type: 'success', content: 'This is usual event.' },
    { type: 'error', content: 'This is error event.' },
  ];
  if (value.date() === 15) return [
    { type: 'warning', content: 'This is warning event' },
    { type: 'success', content: 'This is very long usual event......' },
    { type: 'error', content: 'This is error event 1.' },
    { type: 'error', content: 'This is error event 2.' },
    { type: 'error', content: 'This is error event 3.' },
    { type: 'error', content: 'This is error event 4.' },
  ];
  return [];
};
const colors = { warning: '#faad14', success: '#52c41a', error: '#ff4d4f' };
const calendar = create('antdwc-calendar');
calendar.cellRender = (date, info) => {
  if (info.type === 'date') {
    const list = create('ul');
    Object.assign(list.style, { display: 'flex', flexDirection: 'column', gap: '2px', width: '100%', margin: '0', padding: '0', listStyle: 'none', overflow: 'hidden' });
    for (const item of getListData(date)) {
      const row = create('li');
      Object.assign(row.style, { display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden' });
      const dot = create('span');
      Object.assign(dot.style, { flex: 'none', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: colors[item.type] });
      const text = create('span');
      Object.assign(text.style, { overflow: 'hidden', fontSize: '12px', whiteSpace: 'nowrap', textOverflow: 'ellipsis' });
      text.append(item.content);
      row.append(dot, text);
      list.append(row);
    }
    return list;
  }
  if (info.type === 'month' && date.month() === 8) {
    const box = create('div');
    Object.assign(box.style, { textAlign: 'center' });
    const number = create('div');
    Object.assign(number.style, { fontSize: '28px' });
    number.append('1394');
    box.append(number, 'Backlog number');
    return box;
  }
  return null;
};
return calendar;`,
  render() {
    return noticeCalendar();
  },
};
