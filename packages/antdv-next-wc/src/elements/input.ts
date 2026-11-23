import Input from 'antdv-next/dist/input/index';

import {element} from './_define';

export const AntwcInput = element('antwc-input', Input, {
  slots: ['prefix', 'suffix', 'addonBefore', 'addonAfter', 'clearIcon'],
  expose: ['focus', 'blur', 'select'],
});
