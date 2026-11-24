import Input from 'antdv-next/dist/input/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcInput: AntdwcElement<typeof Input> = element('antdwc-input', Input, {
  slots: ['prefix', 'suffix', 'addonBefore', 'addonAfter', 'clearIcon'],
  excludeProps: ['prefix'],
  expose: ['focus', 'blur', 'select'],
});
