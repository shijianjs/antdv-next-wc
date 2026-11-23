import Alert from 'antdv-next/dist/alert/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcAlert: AntdwcElement<typeof Alert> = element('antdwc-alert', Alert, {
  slots: ['title', 'message', 'description', 'icon', 'action', 'closeIcon'],
});
