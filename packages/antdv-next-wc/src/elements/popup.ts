import Dropdown from 'antdv-next/dist/dropdown/index';
import Popconfirm from 'antdv-next/dist/popconfirm/index';
import Popover from 'antdv-next/dist/popover/index';
import Tooltip from 'antdv-next/dist/tooltip/index';

import {element, type AntdwcElement} from './_define';

/**
 * Popup components keep their trigger in the default slot and their body in a
 * named slot (`title` for Tooltip, `title`/`content` for Popover, etc.). The
 * factory gives every shadow root a `div[data-antdwc-popup]`, so the overlay is
 * rendered inside the same root as the trigger and keeps its styles.
 */
export const AntdwcTooltip: AntdwcElement<typeof Tooltip> = element('antdwc-tooltip', Tooltip, {
  slots: ['title'],
  wrapDefaultSlot: true,
});
export const AntdwcPopover: AntdwcElement<typeof Popover> = element('antdwc-popover', Popover, {
  slots: ['title', 'content'],
  wrapDefaultSlot: true,
});
export const AntdwcPopconfirm: AntdwcElement<typeof Popconfirm> = element('antdwc-popconfirm', Popconfirm, {
  slots: ['title', 'description', 'icon', 'okText', 'cancelText'],
  wrapDefaultSlot: true,
});
export const AntdwcDropdown: AntdwcElement<typeof Dropdown> = element('antdwc-dropdown', Dropdown, {
  wrapDefaultSlot: true,
});
