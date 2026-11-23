import Spin from 'antdv-next/dist/spin/index';

import {element} from './_define';

export const AntwcSpin = element('antwc-spin', Spin, {
  slots: ['indicator', 'description'],
});
