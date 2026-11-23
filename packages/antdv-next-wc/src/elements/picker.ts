import DatePicker, {DateRangePicker} from 'antdv-next/dist/date-picker/index';
import TimePicker, {TimeRangePicker} from 'antdv-next/dist/time-picker/index';

import {element} from './_define';

const dateSlots = ['suffix', 'suffixIcon', 'prefix', 'renderExtraFooter', 'panelRender', 'inputRender', 'cellRender'];

/** DatePicker / RangePicker panels are popups routed by `getPopupContainer`. */
export const AntdwcDatePicker = element('antdwc-date-picker', DatePicker, {
  slots: dateSlots,
});
export const AntdwcRangePicker = element('antdwc-range-picker', DateRangePicker, {
  slots: dateSlots,
});

export const AntdwcTimePicker = element('antdwc-time-picker', TimePicker, {
  slots: ['addon', 'renderExtraFooter', 'suffix', 'suffixIcon', 'prefix'],
});
export const AntdwcTimeRangePicker = element('antdwc-time-range-picker', TimeRangePicker, {
  slots: dateSlots,
});
