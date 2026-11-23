import Tabs from 'antdv-next/dist/tabs/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcTabs: AntdwcElement<typeof Tabs> = element('antdwc-tabs', Tabs, {
  slots: ['tabBarExtraContent'],
});
