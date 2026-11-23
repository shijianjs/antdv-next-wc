import type {DemoDefinition} from '../../docs/demo/types'
import {basicGridDemo} from './basic'
import {flexAlignGridDemo} from './flex-align'
import {flexGridDemo} from './flex'
import {flexOrderGridDemo} from './flex-order'
import {flexStretchGridDemo} from './flex-stretch'
import {gutterGridDemo} from './gutter'
import {offsetGridDemo} from './offset'
import {playgroundGridDemo} from './playground'
import {responsiveGridDemo} from './responsive'
import {responsiveFlexGridDemo} from './responsive-flex'
import {responsiveMoreGridDemo} from './responsive-more'
import {sortGridDemo} from './sort'
import {useBreakpointGridDemo} from './useBreakpoint'

export const gridDemos: DemoDefinition[] = [
  basicGridDemo,
  flexAlignGridDemo,
  flexOrderGridDemo,
  flexStretchGridDemo,
  flexGridDemo,
  gutterGridDemo,
  offsetGridDemo,
  playgroundGridDemo,
  responsiveFlexGridDemo,
  responsiveMoreGridDemo,
  responsiveGridDemo,
  sortGridDemo,
  useBreakpointGridDemo,
]
