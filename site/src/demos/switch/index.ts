import { basicSwitchDemo } from './basic'
import { disabledSwitchDemo } from './disabled'
import { loadingSwitchDemo } from './loading'
import { semanticSwitchDemo } from './semantic'
import { sizeSwitchDemo } from './size'
import { styleClassSwitchDemo } from './style-class'
import { textSwitchDemo } from './text'
import { tokenSwitchDemo } from './token'
import type { DemoDefinition } from '../../docs/demo/types'

export const switchDemos: DemoDefinition[] = [
  basicSwitchDemo,
  disabledSwitchDemo,
  textSwitchDemo,
  sizeSwitchDemo,
  loadingSwitchDemo,
  tokenSwitchDemo,
  styleClassSwitchDemo,
  semanticSwitchDemo,
]
