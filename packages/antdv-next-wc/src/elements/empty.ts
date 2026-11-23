import Empty from 'antdv-next/dist/empty/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcEmpty: AntdwcElement<typeof Empty> = element('antdwc-empty', Empty, {
  slots: ['image', 'description'],
});
