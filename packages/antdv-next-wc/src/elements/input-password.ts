import {InputPassword} from 'antdv-next/dist/input/index';

import {element} from './_define';

export const AntwcInputPassword = element('antwc-input-password', InputPassword, {
  slots: ['prefix', 'suffix', 'addonBefore', 'addonAfter', 'clearIcon'],
  expose: ['focus', 'blur', 'select'],
});
