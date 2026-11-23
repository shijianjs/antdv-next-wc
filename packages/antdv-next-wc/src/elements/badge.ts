import Badge, {BadgeRibbon} from 'antdv-next/dist/badge/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcBadge: AntdwcElement<typeof Badge> = element('antdwc-badge', Badge, {
  slots: ['count', 'text'],
});
export const AntdwcBadgeRibbon: AntdwcElement<typeof BadgeRibbon> = element('antdwc-badge-ribbon', BadgeRibbon, {
  slots: ['text'],
});
