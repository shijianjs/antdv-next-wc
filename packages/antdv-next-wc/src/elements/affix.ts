import Affix from 'antdv-next/dist/affix/index';

import {element} from './_define';

/**
 * Affix pins its default slot content to the viewport. The default slot is
 * wrapped in a real span so Affix has a measurable child to pin.
 */
export const AntdwcAffix = element('antdwc-affix', Affix, {
  wrapDefaultSlot: true,
});
