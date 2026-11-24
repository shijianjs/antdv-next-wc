import Space, {SpaceAddon, SpaceCompact} from 'antdv-next/dist/space/index';

import {element, type AntdwcElement} from './_define';

/**
 * Space reads the default slot as one vnode, so a plain `<slot>` outlet would
 * collapse every light-DOM child into a single flex item. `display: contents`
 * on both the outlet and upstream's item wrapper promotes the slotted children
 * to real flex items, which is what gap / align / wrap are defined against.
 */
const SPACE_SLOT_BRIDGE = ':host{display:block} slot,.ant-space-item{display:contents !important}';

/** Space lays out light-DOM children; a `separator` slot supplies a vertical divider. */
export const AntdwcSpace: AntdwcElement<typeof Space> = element('antdwc-space', Space, {
  slots: ['separator'],
  extraStyle: SPACE_SLOT_BRIDGE,
});

/** Compact joins adjacent controls into one bordered group. */
export const AntdwcSpaceCompact: AntdwcElement<typeof SpaceCompact> = element(
  'antdwc-space-compact',
  SpaceCompact,
  {extraStyle: ':host{display:block} slot,.ant-space-compact-item{display:contents !important}'},
);

/** Addon is the fixed label cell used inside a compact group. */
export const AntdwcSpaceAddon: AntdwcElement<typeof SpaceAddon> = element(
  'antdwc-space-addon',
  SpaceAddon,
);
