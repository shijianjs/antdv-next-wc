import {InputOTP} from 'antdv-next/dist/input/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcInputOtp: AntdwcElement<typeof InputOTP> = element('antdwc-input-otp', InputOTP, {
  slots: ['separator'],
  expose: ['focus', 'blur'],
});
