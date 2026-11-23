import {InputSearch} from 'antdv-next/dist/input/index';

import {element} from './_define';

export const AntwcInputSearch = element('antwc-input-search', InputSearch, {
  slots: ['prefix', 'suffix', 'addonBefore', 'addonAfter', 'clearIcon'],
  expose: ['focus', 'blur', 'select'],
});
