import Calendar from 'antdv-next/dist/calendar/index';
import Image from 'antdv-next/dist/image/index';
import Watermark from 'antdv-next/dist/watermark/index';

import {element, type AntdwcElement} from './_define';

/**
 * Calendar is fully property-driven (`value` / `mode` / `fullscreen`); its
 * named slots are per-cell render outlets and cannot be replaced by attributes.
 */
export const AntdwcCalendar: AntdwcElement<typeof Calendar> = element('antdwc-calendar', Calendar, {
  slots: [
    'dateFullCellRender',
    'dateCellRender',
    'monthFullCellRender',
    'monthCellRender',
    'cellRender',
    'fullCellRender',
    'headerRender',
  ],
});

/** Image's preview overlay is a portal, so it goes through `getPopupContainer`. */
export const AntdwcImage: AntdwcElement<typeof Image> = element('antdwc-image', Image, {
  slots: ['fallback', 'placeholder', 'imageRender', 'cover', 'actionsRender'],
});

/** Watermark paints its canvas over the default slot content. */
export const AntdwcWatermark: AntdwcElement<typeof Watermark> = element('antdwc-watermark', Watermark);
