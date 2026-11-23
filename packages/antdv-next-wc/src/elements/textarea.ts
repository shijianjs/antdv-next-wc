import {TextArea} from 'antdv-next/dist/input/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcTextarea: AntdwcElement<typeof TextArea> = element('antdwc-textarea', TextArea, {
  expose: ['focus', 'blur'],
});
