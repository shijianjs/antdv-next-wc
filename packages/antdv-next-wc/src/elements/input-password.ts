import {InputPassword} from 'antdv-next/dist/input/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcInputPassword: AntdwcElement<typeof InputPassword> = element('antdwc-input-password', InputPassword, {
  slots: ['prefix', 'suffix', 'addonBefore', 'addonAfter', 'clearIcon'],
  excludeProps: ['prefix'],
  expose: ['focus', 'blur', 'select'],
});
