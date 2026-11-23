import Affix from 'antdv-next/dist/affix/index';

import {element, type AntdwcElement} from './_define';

/**
 * Affix pins its default slot content to the viewport. The default slot is
 * wrapped in a real span so Affix has a measurable child to pin.
 *
 * `offsetTop` / `offsetBottom` share names with native read-only layout values;
 * the factory declares element accessors for them (see `DECLARABLE_NATIVE_PROPS`),
 * but `HTMLElement` keeps the instance typing read-only, so demos write them
 * through `Object.assign` instead of a direct assignment.
 */
export const AntdwcAffix: AntdwcElement<typeof Affix> = element('antdwc-affix', Affix, {
  wrapDefaultSlot: true,
});
