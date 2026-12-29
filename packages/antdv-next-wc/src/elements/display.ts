import type {CalendarMode} from 'antdv-next/dist/calendar/index';
import type {VNodeChild, VueElementConstructor} from 'vue';

import Calendar from 'antdv-next/dist/calendar/index';
import Image, {ImagePreviewGroup} from 'antdv-next/dist/image/index';
import Watermark from 'antdv-next/dist/watermark/index';

import {element, type AntdwcElement} from './_define';
import {domToVNode} from '../core/domToVNode';
import type {AntdwcComponentProps} from '../core/createElement';

// Calendar's date type comes from antdv-next's own dayjs dependency; deriving it
// from the component props avoids an undeclared direct dayjs dependency here.
type Dayjs = NonNullable<AntdwcComponentProps<typeof Calendar>['value']>;
type CalendarRenderResult = VNodeChild | HTMLElement | null;
type CalendarHeaderConfig = {
  value: Dayjs;
  type: CalendarMode;
  onChange: (date: Dayjs) => void;
  onTypeChange: (type: CalendarMode) => void;
};
type AntdwcCalendarProps = Omit<
  AntdwcComponentProps<typeof Calendar>,
  | 'dateFullCellRender'
  | 'dateCellRender'
  | 'monthFullCellRender'
  | 'monthCellRender'
  | 'cellRender'
  | 'fullCellRender'
  | 'headerRender'
> & {
  dateFullCellRender?: (date: Dayjs) => CalendarRenderResult;
  dateCellRender?: (date: Dayjs) => CalendarRenderResult;
  monthFullCellRender?: (date: Dayjs) => CalendarRenderResult;
  monthCellRender?: (date: Dayjs) => CalendarRenderResult;
  cellRender?: (date: Dayjs, info: {type: 'date' | 'month'}) => CalendarRenderResult;
  fullCellRender?: (date: Dayjs, info: {type: 'date' | 'month'}) => CalendarRenderResult;
  headerRender?: (config: CalendarHeaderConfig) => CalendarRenderResult;
};

const CALENDAR_RENDER_PROPS = [
  'dateFullCellRender',
  'dateCellRender',
  'monthFullCellRender',
  'monthCellRender',
  'cellRender',
  'fullCellRender',
  'headerRender',
] as const;

/**
 * Calendar is fully property-driven (`value` / `mode` / `fullscreen`); its
 * render props expect VueNode, and a Web Components caller builds cells with
 * plain DOM. Adapt DOM results to VNodes so both styles work.
 */
export const AntdwcCalendar = element('antdwc-calendar', Calendar, {
  slots: [
    'dateFullCellRender',
    'dateCellRender',
    'monthFullCellRender',
    'monthCellRender',
    'cellRender',
    'fullCellRender',
    'headerRender',
  ],
  deriveProps: host => {
    const adapted: Record<string, unknown> = {};
    for (const name of CALENDAR_RENDER_PROPS) {
      const render = (host as unknown as Record<string, unknown>)[name];
      if (typeof render !== 'function') continue;
      adapted[name] = (...args: unknown[]) => domToVNode(render(...args));
    }
    return adapted;
  },
}) as unknown as VueElementConstructor<AntdwcCalendarProps>;

/** Image's preview overlay is a portal, so it goes through `getPopupContainer`. */
export const AntdwcImage: AntdwcElement<typeof Image> = element('antdwc-image', Image, {
  slots: ['fallback', 'placeholder', 'imageRender', 'cover', 'actionsRender'],
});

/** PreviewGroup owns the gallery overlay and forwards `items` / `preview`. */
export const AntdwcImagePreviewGroup: AntdwcElement<typeof ImagePreviewGroup> = element('antdwc-image-preview-group', ImagePreviewGroup, {
  slots: ['countRender', 'actionsRender'],
});

/** Watermark paints its canvas over the default slot content. */
export const AntdwcWatermark: AntdwcElement<typeof Watermark> = element('antdwc-watermark', Watermark);
