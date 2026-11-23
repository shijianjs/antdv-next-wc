import Alert from 'antdv-next/dist/alert/index';

import {element} from './_define';

export const AntdwcAlert = element('antdwc-alert', Alert, {
  slots: ['title', 'message', 'description', 'icon', 'action', 'closeIcon'],
});
