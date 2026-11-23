import Select from 'antdv-next/dist/select/index';

import {element} from './_define';

/**
 * Options are passed as a DOM property (`el.options = [...]`), not as child
 * elements: antd's Select reads option vnodes to build its dropdown, and light
 * DOM children cannot be turned back into vnodes. `update:value` is forwarded
 * as `antdwc-update-value`.
 */
export const AntdwcSelect = element('antdwc-select', Select, {
  slots: ['prefix', 'suffix'],
});
