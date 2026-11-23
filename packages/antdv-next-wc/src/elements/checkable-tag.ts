import CheckableTag from 'antdv-next/dist/tag/CheckableTag';
import CheckableTagGroup from 'antdv-next/dist/tag/CheckableTagGroup';

import {element, type AntdwcElement} from './_define';

/**
 * Controlled tag: the caller owns `checked` and reacts to `antdwc-update-checked`
 * / `antdwc-change`. There is no `value` prop, unlike a checkbox.
 */
export const AntdwcCheckableTag: AntdwcElement<typeof CheckableTag> = element(
  'antdwc-checkable-tag',
  CheckableTag,
  {slots: ['icon']},
);

/**
 * Options are a property, so the array never has to survive an attribute.
 * `multiple` switches the value shape from scalar to array.
 */
export const AntdwcCheckableTagGroup: AntdwcElement<typeof CheckableTagGroup> = element(
  'antdwc-checkable-tag-group',
  CheckableTagGroup,
);
