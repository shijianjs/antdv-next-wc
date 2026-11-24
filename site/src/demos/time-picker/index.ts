import {addonTimePickerDemo} from './addon'
import {basicTimePickerDemo} from './basic'
import {changeOnScrollTimePickerDemo} from './change-on-scroll'
import {disabledTimePickerDemo} from './disabled'
import {hideColumnTimePickerDemo} from './hide-column'
import {intervalOptionsTimePickerDemo} from './interval-options'
import {needConfirmTimePickerDemo} from './need-confirm'
import {rangePickerTimePickerDemo} from './range-picker'
import {semanticTimePickerDemo} from './semantic'
import {sizeTimePickerDemo} from './size'
import {statusTimePickerDemo} from './status'
import {styleClassTimePickerDemo} from './style-class'
import {suffixTimePickerDemo} from './suffix'
import {twelveHoursTimePickerDemo} from './twelve-hours'
import {valueTimePickerDemo} from './value'
import {valueFormatTimePickerDemo} from './value-format'
import {variantTimePickerDemo} from './variant'
import type {DemoDefinition} from '../../docs/demo/types'

export const timePickerDemos: DemoDefinition[] = [
  basicTimePickerDemo,
  valueTimePickerDemo,
  valueFormatTimePickerDemo,
  sizeTimePickerDemo,
  needConfirmTimePickerDemo,
  disabledTimePickerDemo,
  hideColumnTimePickerDemo,
  intervalOptionsTimePickerDemo,
  addonTimePickerDemo,
  twelveHoursTimePickerDemo,
  changeOnScrollTimePickerDemo,
  rangePickerTimePickerDemo,
  variantTimePickerDemo,
  statusTimePickerDemo,
  suffixTimePickerDemo,
  styleClassTimePickerDemo,
  semanticTimePickerDemo,
]
