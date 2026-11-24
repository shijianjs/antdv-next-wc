import Listy from 'antdv-next/dist/listy/index';

import {element, type AntdwcElement} from './_define';

/**
 * Listy is driven by `items` and a host-side `itemRender` function. A scoped
 * slot cannot carry the per-item function across the CE boundary, so callers
 * assign `itemRender` as a property; `scrollTo` is mirrored on the host.
 */
export const AntdwcListy: AntdwcElement<typeof Listy> = element('antdwc-listy', Listy, {
  slots: ['itemRender'],
  expose: ['scrollTo'],
});
