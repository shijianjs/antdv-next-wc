import {asyncTreeSelectDemo} from './async'
import {basicTreeSelectDemo} from './basic'
import {checkableTreeSelectDemo} from './checkable'
import {maxCountTreeSelectDemo} from './max-count'
import {maxCountNoEffectTreeSelectDemo} from './max-count-no-effect'
import {multipleTreeSelectDemo} from './multiple'
import {placementTreeSelectDemo} from './placement'
import {semanticTreeSelectDemo} from './semantic'
import {statusTreeSelectDemo} from './status'
import {styleClassTreeSelectDemo} from './style-class'
import {suffixTreeSelectDemo} from './suffix'
import {treeDataTreeSelectDemo} from './tree-data'
import {treeLineTreeSelectDemo} from './tree-line'
import {variantTreeSelectDemo} from './variant'
import type {DemoDefinition} from '../../docs/demo/types'

export const treeSelectDemos: DemoDefinition[] = [
  basicTreeSelectDemo,
  multipleTreeSelectDemo,
  treeDataTreeSelectDemo,
  checkableTreeSelectDemo,
  asyncTreeSelectDemo,
  treeLineTreeSelectDemo,
  placementTreeSelectDemo,
  variantTreeSelectDemo,
  statusTreeSelectDemo,
  maxCountTreeSelectDemo,
  maxCountNoEffectTreeSelectDemo,
  suffixTreeSelectDemo,
  styleClassTreeSelectDemo,
  semanticTreeSelectDemo,
]
