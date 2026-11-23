import Spin from 'antdv-next/dist/spin/index';

import {element} from './_define';

export const AntdwcSpin = element('antdwc-spin', Spin, {
  slots: ['indicator', 'description'],
});
