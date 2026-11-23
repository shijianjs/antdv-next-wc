import InputNumber from 'antdv-next/dist/input-number/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcInputNumber: AntdwcElement<typeof InputNumber> = element('antdwc-input-number', InputNumber, {
  slots: [],
  expose: ['focus', 'blur'],
});
