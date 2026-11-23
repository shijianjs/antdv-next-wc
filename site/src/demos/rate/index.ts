import { basicRateDemo } from './basic'
import { characterRateDemo } from './character'
import { characterFunctionRateDemo } from './character-function'
import { clearRateDemo } from './clear'
import { disabledRateDemo } from './disabled'
import { halfRateDemo } from './half'
import { sizeRateDemo } from './size'
import { textRateDemo } from './text'
import { tokenRateDemo } from './token'
import type { DemoDefinition } from '../../docs/demo/types'

export const rateDemos: DemoDefinition[] = [
  basicRateDemo,
  characterFunctionRateDemo,
  characterRateDemo,
  clearRateDemo,
  tokenRateDemo,
  disabledRateDemo,
  halfRateDemo,
  sizeRateDemo,
  textRateDemo,
]
