import {basicDatePickerDemo} from './basic'
import {rangePickerDatePickerDemo} from './range-picker'
import {multipleDatePickerDemo} from './multiple'
import {needConfirmDatePickerDemo} from './need-confirm'
import {switchableDatePickerDemo} from './switchable'
import {formatDatePickerDemo} from './format'
import {valueFormatDatePickerDemo} from './value-format'
import {timeDatePickerDemo} from './time'
import {maskDatePickerDemo} from './mask'
import {dateRangeDatePickerDemo} from './date-range'
import {disabledDatePickerDemo} from './disabled'
import {disabledDateDatePickerDemo} from './disabled-date'
import {allowEmptyDatePickerDemo} from './allow-empty'
import {selectInRangeDatePickerDemo} from './select-in-range'
import {presetRangesDatePickerDemo} from './preset-ranges'
import {extraFooterDatePickerDemo} from './extra-footer'
import {sizeDatePickerDemo} from './size'
import {cellRenderDatePickerDemo} from './cell-render'
import {componentsDatePickerDemo} from './components'
import {externalPanelDatePickerDemo} from './external-panel'
import {buddhistEraDatePickerDemo} from './buddhist-era'
import {statusDatePickerDemo} from './status'
import {variantDatePickerDemo} from './variant'
import {styleClassDatePickerDemo} from './style-class'
import {placementDatePickerDemo} from './placement'
import {suffixDatePickerDemo} from './suffix'
import {semanticDatePickerDemo} from './semantic'
import type {DemoDefinition} from '../../docs/demo/types'

/** Catalog order: basic → range-picker → … → _semantic. */
export const datePickerDemos: DemoDefinition[] = [
  basicDatePickerDemo,
  rangePickerDatePickerDemo,
  multipleDatePickerDemo,
  needConfirmDatePickerDemo,
  switchableDatePickerDemo,
  formatDatePickerDemo,
  valueFormatDatePickerDemo,
  timeDatePickerDemo,
  maskDatePickerDemo,
  dateRangeDatePickerDemo,
  disabledDatePickerDemo,
  disabledDateDatePickerDemo,
  allowEmptyDatePickerDemo,
  selectInRangeDatePickerDemo,
  presetRangesDatePickerDemo,
  extraFooterDatePickerDemo,
  sizeDatePickerDemo,
  cellRenderDatePickerDemo,
  componentsDatePickerDemo,
  externalPanelDatePickerDemo,
  buddhistEraDatePickerDemo,
  statusDatePickerDemo,
  variantDatePickerDemo,
  styleClassDatePickerDemo,
  placementDatePickerDemo,
  suffixDatePickerDemo,
  semanticDatePickerDemo,
]
