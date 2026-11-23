import Tag from 'antdv-next/dist/tag/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcTag: AntdwcElement<typeof Tag> = element('antdwc-tag', Tag, {
  slots: ['icon', 'closeIcon'],
});
