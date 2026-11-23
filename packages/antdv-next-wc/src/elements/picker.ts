import DatePicker, {DateRangePicker} from 'antdv-next/dist/date-picker/index';
import TimePicker, {TimeRangePicker} from 'antdv-next/dist/time-picker/index';

import {element, type AntdwcElement} from './_define';

const dateSlots = ['suffix', 'suffixIcon', 'prefix', 'renderExtraFooter', 'panelRender', 'inputRender', 'cellRender'];

/** DatePicker / RangePicker panels are popups routed by `getPopupContainer`. */
export const AntdwcDatePicker: AntdwcElement<typeof DatePicker> = element('antdwc-date-picker', DatePicker, {
  slots: dateSlots,
});
export const AntdwcRangePicker: AntdwcElement<typeof DateRangePicker> = element('antdwc-range-picker', DateRangePicker, {
  slots: dateSlots,
});

export const AntdwcTimePicker: AntdwcElement<typeof TimePicker> = element('antdwc-time-picker', TimePicker, {
  slots: ['addon', 'renderExtraFooter', 'suffix', 'suffixIcon', 'prefix'],
});
export const AntdwcTimeRangePicker: AntdwcElement<typeof TimeRangePicker> = element('antdwc-time-range-picker', TimeRangePicker, {
  slots: dateSlots,
});
