import { advanceCountInputDemo } from './advance-count'
import { allowClearInputDemo } from './allow-clear'
import { autosizeInputDemo } from './autosize'
import { basicInputDemo } from './basic'
import { compactInputDemo } from './compact-style'
import { focusInputDemo } from './focus'
import { otpInputDemo } from './otp'
import { passwordInputDemo } from './password'
import { presuffixInputDemo } from './presuffix'
import { searchInputDemo } from './search'
import { searchLoadingInputDemo } from './search-loading'
import {
  semanticInputDemo,
  semanticOtpInputDemo,
  semanticPasswordInputDemo,
  semanticSearchInputDemo,
  semanticTextareaInputDemo,
} from './semantic'
import { showCountInputDemo } from './show-count'
import { sizeInputDemo } from './size'
import { statusInputDemo } from './status'
import { styleClassInputDemo } from './style-class'
import { subcomponentVariantInputDemo } from './subcomponent-variant'
import { textareaInputDemo } from './textarea'
import { tooltipInputDemo } from './tooltip'
import { variantInputDemo } from './variant'
import type { DemoDefinition } from '../../docs/demo/types'

export const inputDemos: DemoDefinition[] = [
  basicInputDemo,
  sizeInputDemo,
  variantInputDemo,
  subcomponentVariantInputDemo,
  compactInputDemo,
  searchInputDemo,
  searchLoadingInputDemo,
  textareaInputDemo,
  autosizeInputDemo,
  otpInputDemo,
  tooltipInputDemo,
  presuffixInputDemo,
  passwordInputDemo,
  allowClearInputDemo,
  showCountInputDemo,
  advanceCountInputDemo,
  statusInputDemo,
  focusInputDemo,
  styleClassInputDemo,
  semanticInputDemo,
  semanticTextareaInputDemo,
  semanticSearchInputDemo,
  semanticPasswordInputDemo,
  semanticOtpInputDemo,
]
