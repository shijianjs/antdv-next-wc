import {InputSearch} from 'antdv-next/dist/input/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcInputSearch: AntdwcElement<typeof InputSearch> = element('antdwc-input-search', InputSearch, {
  slots: ['prefix', 'suffix', 'addonBefore', 'addonAfter', 'clearIcon'],
  excludeProps: ['prefix'],
  expose: ['focus', 'blur', 'select'],
});
