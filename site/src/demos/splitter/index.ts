import type { DemoDefinition } from '../../docs/demo/types'
import { sizeSplitterDemo } from './size'
import { verticalSplitterDemo } from './vertical'
import { controlSplitterDemo } from './control'
import { collapsibleSplitterDemo } from './collapsible'
import { collapsibleIconSplitterDemo } from './collapsible-icon'
import { multipleSplitterDemo } from './multiple'
import { groupSplitterDemo } from './group'
import { sizeMixSplitterDemo } from './size-mix'
import { lazySplitterDemo } from './lazy'
import { resetSplitterDemo } from './reset'
import { styleClassSplitterDemo } from './style-class'
import { semanticSplitterDemo } from './_semantic'
import './splitter-demo.css'

export const splitterDemos: DemoDefinition[] = [
  sizeSplitterDemo,
  verticalSplitterDemo,
  controlSplitterDemo,
  collapsibleSplitterDemo,
  collapsibleIconSplitterDemo,
  multipleSplitterDemo,
  groupSplitterDemo,
  sizeMixSplitterDemo,
  lazySplitterDemo,
  resetSplitterDemo,
  styleClassSplitterDemo,
  semanticSplitterDemo,
]
