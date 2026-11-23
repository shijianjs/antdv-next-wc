import { basicDemo } from './basic'
import { blockButtonDemo } from './block'
import { chineseSpaceButtonDemo } from './chinese-space'
import { colorVariantDemo } from './color-variant'
import { dangerButtonDemo } from './danger'
import { disabledDemo } from './disabled'
import { ghostButtonDemo } from './ghost'
import { iconButtonDemo } from './icon'
import { iconPlacementButtonDemo } from './icon-placement'
import { linearGradientButtonDemo } from './linear-gradient'
import { loadingButtonDemo } from './loading'
import { multipleButtonDemo } from './multiple'
import { semanticButtonDemo } from './semantic'
import { sizeDemo } from './size'
import { styleClassButtonDemo } from './style-class'
import type { DemoDefinition } from '../../docs/demo/types'

export const buttonDemos: DemoDefinition[] = [
  basicDemo,
  colorVariantDemo,
  iconButtonDemo,
  iconPlacementButtonDemo,
  disabledDemo,
  loadingButtonDemo,
  ghostButtonDemo,
  sizeDemo,
  dangerButtonDemo,
  multipleButtonDemo,
  blockButtonDemo,
  linearGradientButtonDemo,
  chineseSpaceButtonDemo,
  styleClassButtonDemo,
  semanticButtonDemo,
]
