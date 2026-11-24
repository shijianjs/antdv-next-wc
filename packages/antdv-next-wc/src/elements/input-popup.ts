import AutoComplete from 'antdv-next/dist/auto-complete/index';
import Input, {InputSearch, TextArea} from 'antdv-next/dist/input/index';
import Cascader from 'antdv-next/dist/cascader/index';
import ColorPicker from 'antdv-next/dist/color-picker/index';
import Mentions from 'antdv-next/dist/mentions/index';

import {element, type AntdwcElement} from './_define';

/** All four render their panel through a portal, handled by the shadow popup container. */
export const AntdwcAutoComplete: AntdwcElement<typeof AutoComplete> = element('antdwc-auto-complete', AutoComplete, {
  slots: ['suffix', 'suffixIcon', 'prefix', 'tagRender'],
  // A custom input has to be a real Vue component: AutoComplete injects value and
  // listens for input events, which a nested antdwc-* host cannot forward
  // across its own shadow boundary.
  cloneDefaultChildren: true,
  cloneDefaultChildrenSkipSlots: true,
  cloneChildComponents: {
    'antdwc-input': Input,
    'antdwc-input-search': InputSearch,
    'antdwc-textarea': TextArea,
  },
  cloneProps: [
    'value',
    'defaultValue',
    'placeholder',
    'disabled',
    'variant',
    'size',
    'styles',
    'enterButton',
  ],
});

export const AntdwcCascader: AntdwcElement<typeof Cascader> = element('antdwc-cascader', Cascader, {
  slots: ['suffix', 'suffixIcon', 'notFoundContent', 'popupRender', 'displayRender'],
});

export const AntdwcMentions: AntdwcElement<typeof Mentions> = element('antdwc-mentions', Mentions, {
  slots: ['suffix', 'labelRender', 'popupRender'],
});

export const AntdwcColorPicker: AntdwcElement<typeof ColorPicker> = element('antdwc-color-picker', ColorPicker);
