import dayjs, {type Dayjs} from 'dayjs';
import {h} from 'vue';
import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function yearOptions(value: Dayjs) {
  const year = value.year();
  return Array.from({length: 20}, (_, index) => {
    const current = year - 10 + index;
    return {label: String(current), value: current};
  });
}

function monthOptions() {
  return MONTHS.map((label, value) => ({label, value}));
}

function customHeader(calendar: HTMLElement & {value?: Dayjs; mode?: 'month' | 'year'}) {
  return (config: {
    value: Dayjs;
    type: 'month' | 'year';
    onChange: (date: Dayjs) => void;
    onTypeChange: (type: 'month' | 'year') => void;
  }) => {
    const setValue = (next: Dayjs) => {
      calendar.value = next;
      config.onChange(next);
    };
    const select = (value: number, options: Array<{label: string; value: number}>, onChange: (value: number) => void) =>
      h('select', {
        value: String(value),
        style: 'height:24px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;padding:0 4px',
        onChange: (event: Event) => onChange(Number((event.target as HTMLSelectElement).value)),
      }, options.map(option => h('option', {value: String(option.value)}, option.label)));
    const radio = (label: string, value: 'month' | 'year') => h('label', {
      style: 'display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border:1px solid #d9d9d9;border-radius:4px;background:#fff',
    }, [
      h('input', {
        type: 'radio',
        checked: config.type === value,
        onChange: () => {
          calendar.mode = value;
          config.onTypeChange(value);
        },
      }),
      label,
    ]);
    return h('div', {style: 'padding:8px'}, [
      h('h4', {style: 'margin:0 0 8px;font-size:16px;font-weight:600'}, 'Custom header'),
      h('div', {style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap'}, [
        radio('Month', 'month'),
        radio('Year', 'year'),
        select(config.value.year(), yearOptions(config.value), value => setValue(config.value.clone().year(value))),
        select(config.value.month(), monthOptions(), value => setValue(config.value.clone().month(value))),
      ]),
    ]);
  };
}

function customizeHeaderCalendar() {
  const calendar = create('antdwc-calendar');
  calendar.fullscreen = false;
  calendar.styles = {
    root: {width: '300px', border: '1px solid #d9d9d9', borderRadius: '8px'},
  };
  calendar.headerRender = customHeader(calendar);
  return calendar;
}

const CODE = `const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const calendar = create('antdwc-calendar');
calendar.fullscreen = false;
calendar.styles = { root: { width: '300px', border: '1px solid #d9d9d9', borderRadius: '8px' } };
const select = (value, options, onChange) => h('select', {
  value: String(value),
  style: 'height:24px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;padding:0 4px',
  onChange: event => onChange(Number(event.target.value)),
}, options.map(option => h('option', { value: String(option.value) }, option.label)));
const radio = (label, value, type, onTypeChange) => h('label', {
  style: 'display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border:1px solid #d9d9d9;border-radius:4px;background:#fff',
}, [
  h('input', {
    type: 'radio',
    checked: type === value,
    onChange: () => { calendar.mode = value; onTypeChange(value); },
  }),
  label,
]);
calendar.headerRender = config => {
  const yearOptions = Array.from({ length: 20 }, (_, index) => {
    const year = config.value.year() - 10 + index;
    return { label: String(year), value: year };
  });
  const monthOptions = MONTHS.map((label, value) => ({ label, value }));
  const setValue = next => { calendar.value = next; config.onChange(next); };
  return h('div', { style: 'padding:8px' }, [
    h('h4', { style: 'margin:0 0 8px;font-size:16px;font-weight:600' }, 'Custom header'),
    h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap' }, [
      radio('Month', 'month', config.type, config.onTypeChange),
      radio('Year', 'year', config.type, config.onTypeChange),
      select(config.value.year(), yearOptions, value => setValue(config.value.clone().year(value))),
      select(config.value.month(), monthOptions, value => setValue(config.value.clone().month(value))),
    ]),
  ]);
};
return calendar;`;

export const customizeHeaderCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: 'customize-header',
  title: '自定义头部',
  description: 'headerRender 返回 VNode，用原生 select 与 radio 控制年份、月份和月/年视图。',
  code: CODE,
  render() {
    return customizeHeaderCalendar();
  },
};
