import Spin from 'antdv-next/dist/spin/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcSpin: AntdwcElement<typeof Spin> = element('antdwc-spin', Spin, {
  slots: ['indicator', 'description'],
});
