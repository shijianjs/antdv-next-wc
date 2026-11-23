import Button from 'antdv-next/dist/button/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcButton: AntdwcElement<typeof Button> = element('antdwc-button', Button, {
  slots: ['icon', 'loadingIcon'],
});
