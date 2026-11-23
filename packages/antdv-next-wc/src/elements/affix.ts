import Affix from 'antdv-next/dist/affix/index';

import {element, type AntdwcElement} from './_define';

/**
 * Affix pins its default slot content to the viewport. The default slot is
 * wrapped in a real span so Affix has a measurable child to pin.
 */
export const AntdwcAffix: AntdwcElement<typeof Affix> = element('antdwc-affix', Affix, {
  wrapDefaultSlot: true,
});
