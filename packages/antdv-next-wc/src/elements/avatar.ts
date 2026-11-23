import Avatar from 'antdv-next/dist/avatar/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcAvatar: AntdwcElement<typeof Avatar> = element('antdwc-avatar', Avatar, {
  slots: ['icon', 'src'],
});
