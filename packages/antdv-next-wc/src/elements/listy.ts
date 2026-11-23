import Listy from 'antdv-next/dist/listy/index';

import {element} from './_define';

/**
 * Listy is driven by `items`. `itemRender` is exposed as a scoped slot.
 * Upstream also requires `rowKey` and `itemRender` functions; scoped slot
 * content cannot supply functions across the CE boundary, so plain `items`
 * get identity functions here. Pass an `itemRender` slot to override rendering.
 */
export const AntdwcListy = element('antdwc-listy', Listy, {
  slots: ['itemRender'],
  deriveProps: () => ({
    rowKey: (item: unknown) => item,
    itemRender: (item: unknown) => String(item),
  }),
});
