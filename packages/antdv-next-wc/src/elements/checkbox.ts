import Checkbox, {CheckboxGroup} from 'antdv-next/dist/checkbox/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcCheckbox: AntdwcElement<typeof Checkbox> = element('antdwc-checkbox', Checkbox);
export const AntdwcCheckboxGroup: AntdwcElement<typeof CheckboxGroup> = element('antdwc-checkbox-group', CheckboxGroup);
