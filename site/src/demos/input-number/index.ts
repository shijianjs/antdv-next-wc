import { basicInputNumberDemo } from './basic'
import { allowClearInputNumberDemo } from './allow-clear'
import { changeOnWheelInputNumberDemo } from './change-on-wheel'
import { digitInputNumberDemo } from './digit'
import { disabledInputNumberDemo } from './disabled'
import { feedbackSuffixInputNumberDemo } from './feedback-suffix-debug'
import { focusInputNumberDemo } from './focus'
import { formatterInputNumberDemo } from './formatter'
import { keyboardInputNumberDemo } from './keyboard'
import { outOfRangeInputNumberDemo } from './out-of-range'
import { presuffixInputNumberDemo } from './presuffix'
import { semanticInputNumberDemo } from './semantic'
import { sizeInputNumberDemo } from './size'
import { spinnerInputNumberDemo } from './spinner'
import { statusInputNumberDemo } from './status'
import { styleClassInputNumberDemo } from './style-class'
import { variantInputNumberDemo } from './variant'
import type { DemoDefinition } from '../../docs/demo/types'

export const inputNumberDemos: DemoDefinition[] = [
  basicInputNumberDemo,
  sizeInputNumberDemo,
  disabledInputNumberDemo,
  digitInputNumberDemo,
  formatterInputNumberDemo,
  keyboardInputNumberDemo,
  changeOnWheelInputNumberDemo,
  variantInputNumberDemo,
  spinnerInputNumberDemo,
  outOfRangeInputNumberDemo,
  presuffixInputNumberDemo,
  allowClearInputNumberDemo,
  statusInputNumberDemo,
  focusInputNumberDemo,
  styleClassInputNumberDemo,
  feedbackSuffixInputNumberDemo,
  semanticInputNumberDemo,
]
