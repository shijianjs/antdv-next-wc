import { alignFlexDemo } from './align'
import { basicFlexDemo } from './basic'
import { combinationFlexDemo } from './combination'
import { gapFlexDemo } from './gap'
import { wrapFlexDemo } from './wrap'
import type { DemoDefinition } from '../../docs/demo/types'

export const flexDemos: DemoDefinition[] = [
  basicFlexDemo,
  alignFlexDemo,
  gapFlexDemo,
  wrapFlexDemo,
  combinationFlexDemo,
]
