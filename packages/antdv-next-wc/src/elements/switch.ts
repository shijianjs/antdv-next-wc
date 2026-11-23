import Switch from 'antdv-next/dist/switch/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcSwitch: AntdwcElement<typeof Switch> = element('antdwc-switch', Switch, {
  slots: ['checkedChildren', 'unCheckedChildren'],
});
