import type {DemoDefinition} from '../../docs/demo/types'
import {basicTagDemo} from './basic'
import {checkableTagDemo} from './checkable'
import {colorfulTagDemo} from './colorful'
import {controlTagDemo} from './control'
import {customizeTagDemo} from './customize'
import {disabledTagDemo} from './disabled'
import {iconTagDemo} from './icon'
import {semanticTagDemo} from './semantic'
import {statusTagDemo} from './status'
import {styleClassTagDemo} from './style-class'

export const tagDemos: DemoDefinition[] = [
  basicTagDemo,
  colorfulTagDemo,
  controlTagDemo,
  checkableTagDemo,
  iconTagDemo,
  statusTagDemo,
  customizeTagDemo,
  disabledTagDemo,
  styleClassTagDemo,
  semanticTagDemo,
]
