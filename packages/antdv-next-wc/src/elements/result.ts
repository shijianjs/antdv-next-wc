import Result from 'antdv-next/dist/result/index';

import {element} from './_define';

export const AntwcResult = element('antwc-result', Result, {
  slots: ['icon', 'title', 'subTitle', 'extra'],
});
