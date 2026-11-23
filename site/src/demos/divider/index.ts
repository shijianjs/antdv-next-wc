import { customizeStyleDividerDemo } from './customize-style'
import { horizontalDividerDemo } from './horizontal'
import { plainDividerDemo } from './plain'
import { sizeDividerDemo } from './size'
import { semanticDividerDemo } from './semantic'
import { styleClassDividerDemo } from './style-class'
import { variantDividerDemo } from './variant'
import { verticalDividerDemo } from './vertical'
import { withTextDividerDemo } from './with-text'
import type { DemoDefinition } from '../../docs/demo/types'

export const dividerDemos: DemoDefinition[] = [
  horizontalDividerDemo,
  withTextDividerDemo,
  verticalDividerDemo,
  plainDividerDemo,
  variantDividerDemo,
  sizeDividerDemo,
  customizeStyleDividerDemo,
  styleClassDividerDemo,
  semanticDividerDemo,
]
