import Alert from 'antdv-next/dist/alert/index';

import {element} from './_define';

export const AntwcAlert = element('antwc-alert', Alert, {
  slots: ['title', 'message', 'description', 'icon', 'action', 'closeIcon'],
});
