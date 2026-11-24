import dayjs, {type Dayjs} from 'dayjs';
import {HolidayUtil, Lunar} from 'lunar-typescript';
import {h} from 'vue';
import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

function yearLabel(year: number): string {
  const lunar = Lunar.fromDate(new Date(year + 1, 0));
  return `${lunar.getYearInChinese()}年（${lunar.getYearInGanZhi()}${lunar.getYearShengXiao()}年）`;
}

function monthLabel(month: number, value: Dayjs): string {
  const lunar = Lunar.fromDate(new Date(value.year(), month));
  return `${month + 1}月（${lunar.getMonthInChinese()}月）`;
}

function monthOptions(value: Dayjs): Array<{label: string; value: number}> {
  return Array.from({length: 12}, (_, index) => ({
    label: monthLabel(index, value),
    value: index,
  }));
}

function yearOptions(value: Dayjs): Array<{label: string; value: number}> {
  const year = value.year();
  return Array.from({length: 20}, (_, index) => {
    const current = year - 10 + index;
    return {label: yearLabel(current), value: current};
  });
}

function cellDate(date: Dayjs) {
  const lunar = Lunar.fromDate(date.toDate());
  const holiday = HolidayUtil.getHoliday(date.get('year'), date.get('month') + 1, date.get('date'));
  const displayHoliday = holiday && holiday.getTarget() === holiday.getDay() ? holiday.getName() : undefined;
  return {
    lunar: lunar.getDayInChinese(),
    solarTerm: lunar.getJieQi(),
    holiday: displayHoliday,
    weekend: date.day() === 0 || date.day() === 6,
  };
}

function dateCell(date: Dayjs, selected: Dayjs, panel: Dayjs): HTMLElement {
  const info = cellDate(date);
  const current = selected.isSame(date, 'date');
  const today = date.isSame(dayjs(), 'date');
  const gray = !panel.isSame(date, 'month');
  const root = create('div');
  Object.assign(root.style, {position: 'relative', height: '100%'});
  const halo = create('div');
  Object.assign(halo.style, {
    position: 'absolute',
    inset: '0',
    margin: 'auto',
    width: '40px',
    height: '40px',
    borderRadius: '4px',
    border: today ? '1px solid #1677ff' : '1px solid transparent',
    backgroundColor: current ? '#1677ff' : 'transparent',
  });
  const text = create('div');
  Object.assign(text.style, {position: 'relative', zIndex: '1', textAlign: 'center'});
  const day = create('span');
  Object.assign(day.style, {
    color: current ? '#fff' : info.weekend ? '#ff4d4f' : '',
    opacity: gray ? '0.4' : '1',
  });
  day.append(String(date.get('date')));
  const lunar = create('div');
  Object.assign(lunar.style, {
    color: current ? '#fff' : 'rgba(0, 0, 0, 0.45)',
    fontSize: '12px',
    opacity: gray ? '0.4' : '1',
  });
  lunar.append(info.holiday || info.solarTerm || info.lunar);
  text.append(day, lunar);
  root.append(halo, text);
  return root;
}

function monthCell(date: Dayjs, selected: Dayjs): HTMLElement {
  const lunar = Lunar.fromDate(new Date(date.get('year'), date.get('month')));
  const current = selected.isSame(date, 'month');
  const root = create('div');
  Object.assign(root.style, {
    width: '120px',
    padding: '5px 0',
    borderRadius: '4px',
    textAlign: 'center',
    color: current ? '#fff' : '',
    backgroundColor: current ? '#1677ff' : 'transparent',
  });
  root.append(`${date.get('month') + 1}月（${lunar.getMonthInChinese()} 月）`);
  return root;
}

function header(
  calendar: HTMLElement & {value?: Dayjs; mode?: 'month' | 'year'},
  config: {value: Dayjs; type: 'month' | 'year'; onChange: (date: Dayjs) => void; onTypeChange: (type: 'month' | 'year') => void},
) {
  const setValue = (next: Dayjs) => {
    calendar.value = next;
    config.onChange(next);
  };
  const year = h('select', {
    value: String(config.value.year()),
    style: 'height:24px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;padding:0 4px',
    onChange: (event: Event) => setValue(config.value.clone().year(Number((event.target as HTMLSelectElement).value))),
  }, yearOptions(config.value).map(option => h('option', {value: String(option.value)}, option.label)));
  const month = h('select', {
    value: String(config.value.month()),
    style: 'height:24px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;padding:0 4px',
    onChange: (event: Event) => setValue(config.value.clone().month(Number((event.target as HTMLSelectElement).value))),
  }, monthOptions(config.value).map(option => h('option', {value: String(option.value)}, option.label)));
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
  return h('div', {style: 'display:flex;justify-content:flex-end;gap:8px;padding:8px;align-items:center'}, [
    year,
    month,
    radio('月', 'month'),
    radio('年', 'year'),
  ]);
}

function lunarCalendar() {
  const calendar = create('antdwc-calendar');
  let selected = dayjs();
  let panel = dayjs();
  calendar.fullscreen = false;
  calendar.styles = {
    root: {width: '450px', border: '1px solid #d9d9d9', borderRadius: '4px', padding: '5px'},
  };
  calendar.fullCellRender = (date: Dayjs, info: {type: 'date' | 'month'}) => {
    if (info.type === 'date') return dateCell(date, selected, panel);
    if (info.type === 'month') return monthCell(date, selected);
    return null;
  };
  calendar.headerRender = (config: {
    value: Dayjs;
    type: 'month' | 'year';
    onChange: (date: Dayjs) => void;
    onTypeChange: (type: 'month' | 'year') => void;
  }) => header(calendar, config);
  calendar.addEventListener('antdwc-select', event => {
    selected = (event as CustomEvent).detail[0];
    calendar.value = selected;
  });
  calendar.addEventListener('antdwc-panelChange', event => {
    const detail = (event as CustomEvent).detail;
    panel = detail[0];
  });
  return calendar;
}

const CODE = `const getYearLabel = year => {
  const lunar = Lunar.fromDate(new Date(year + 1, 0));
  return lunar.getYearInChinese() + '年（' + lunar.getYearInGanZhi() + lunar.getYearShengXiao() + '年）';
};
const getMonthLabel = (month, value) => {
  const lunar = Lunar.fromDate(new Date(value.year(), month));
  return (month + 1) + '月（' + lunar.getMonthInChinese() + '月）';
};
const yearOptions = value => Array.from({ length: 20 }, (_, index) => {
  const year = value.year() - 10 + index;
  return { label: getYearLabel(year), value: year };
});
const monthOptions = value => Array.from({ length: 12 }, (_, index) => ({
  label: getMonthLabel(index, value), value: index,
}));
const cellDate = date => {
  const lunar = Lunar.fromDate(date.toDate());
  const holiday = HolidayUtil.getHoliday(date.get('year'), date.get('month') + 1, date.get('date'));
  return {
    lunar: lunar.getDayInChinese(),
    solarTerm: lunar.getJieQi(),
    holiday: holiday && holiday.getTarget() === holiday.getDay() ? holiday.getName() : undefined,
    weekend: date.day() === 0 || date.day() === 6,
  };
};
let selected = dayjs();
let panel = dayjs();
const calendar = create('antdwc-calendar');
calendar.fullscreen = false;
calendar.styles = { root: { width: '450px', border: '1px solid #d9d9d9', borderRadius: '4px', padding: '5px' } };
calendar.fullCellRender = (date, info) => {
  if (info.type === 'month') {
    const lunar = Lunar.fromDate(new Date(date.get('year'), date.get('month')));
    const current = selected.isSame(date, 'month');
    const root = create('div');
    Object.assign(root.style, { width: '120px', padding: '5px 0', borderRadius: '4px', textAlign: 'center', color: current ? '#fff' : '', backgroundColor: current ? '#1677ff' : 'transparent' });
    root.append((date.get('month') + 1) + '月（' + lunar.getMonthInChinese() + ' 月）');
    return root;
  }
  if (info.type !== 'date') return null;
  const detail = cellDate(date);
  const current = selected.isSame(date, 'date');
  const today = date.isSame(dayjs(), 'date');
  const gray = !panel.isSame(date, 'month');
  const root = create('div');
  Object.assign(root.style, { position: 'relative', height: '100%' });
  const halo = create('div');
  Object.assign(halo.style, { position: 'absolute', inset: '0', margin: 'auto', width: '40px', height: '40px', borderRadius: '4px', border: today ? '1px solid #1677ff' : '1px solid transparent', backgroundColor: current ? '#1677ff' : 'transparent' });
  const text = create('div');
  Object.assign(text.style, { position: 'relative', zIndex: '1', textAlign: 'center' });
  const day = create('span');
  Object.assign(day.style, { color: current ? '#fff' : detail.weekend ? '#ff4d4f' : '', opacity: gray ? '0.4' : '1' });
  day.append(String(date.get('date')));
  const lunar = create('div');
  Object.assign(lunar.style, { color: current ? '#fff' : 'rgba(0, 0, 0, 0.45)', fontSize: '12px', opacity: gray ? '0.4' : '1' });
  lunar.append(detail.holiday || detail.solarTerm || detail.lunar);
  text.append(day, lunar);
  root.append(halo, text);
  return root;
};
const setValue = next => { calendar.value = next; };
calendar.headerRender = config => {
  const year = h('select', {
    value: String(config.value.year()),
    style: 'height:24px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;padding:0 4px',
    onChange: event => setValue(config.value.clone().year(Number(event.target.value))),
  }, yearOptions(config.value).map(option => h('option', { value: String(option.value) }, option.label)));
  const month = h('select', {
    value: String(config.value.month()),
    style: 'height:24px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;padding:0 4px',
    onChange: event => setValue(config.value.clone().month(Number(event.target.value))),
  }, monthOptions(config.value).map(option => h('option', { value: String(option.value) }, option.label)));
  const radio = (label, value) => h('label', {
    style: 'display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border:1px solid #d9d9d9;border-radius:4px;background:#fff',
  }, [
    h('input', { type: 'radio', checked: config.type === value, onChange: () => { calendar.mode = value; config.onTypeChange(value); } }),
    label,
  ]);
  return h('div', { style: 'display:flex;justify-content:flex-end;gap:8px;padding:8px;align-items:center' }, [
    year, month, radio('月', 'month'), radio('年', 'year'),
  ]);
};
calendar.addEventListener('antdwc-select', event => { selected = event.detail[0]; calendar.value = selected; });
calendar.addEventListener('antdwc-panelChange', event => { panel = event.detail[0]; });
return calendar;`;

export const lunarCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: 'lunar',
  title: '农历日历',
  description: '用 fullCellRender 与 headerRender 展示农历、节气，并把选中日期写回日历。',
  code: CODE,
  render() {
    return lunarCalendar();
  },
};
