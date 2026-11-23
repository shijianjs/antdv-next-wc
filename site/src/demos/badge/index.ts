import type {DemoDefinition} from '../../docs/demo/types'
import {semanticBadgeDemo} from './_semantic'
import {semanticRibbonBadgeDemo} from './_semantic_ribbon'
import {basicBadgeDemo} from './basic'
import {changeBadgeDemo} from './change'
import {colorfulBadgeDemo} from './colorful'
import {dotBadgeDemo} from './dot'
import {linkBadgeDemo} from './link'
import {noWrapperBadgeDemo} from './no-wrapper'
import {offsetBadgeDemo} from './offset'
import {overflowBadgeDemo} from './overflow'
import {ribbonBadgeDemo} from './ribbon'
import {sizeBadgeDemo} from './size'
import {statusBadgeDemo} from './status'
import {styleClassBadgeDemo} from './style-class'
import {titleBadgeDemo} from './title'

export const badgeDemos: DemoDefinition[] = [
  basicBadgeDemo,
  changeBadgeDemo,
  colorfulBadgeDemo,
  dotBadgeDemo,
  linkBadgeDemo,
  noWrapperBadgeDemo,
  offsetBadgeDemo,
  overflowBadgeDemo,
  ribbonBadgeDemo,
  sizeBadgeDemo,
  statusBadgeDemo,
  styleClassBadgeDemo,
  titleBadgeDemo,
  semanticBadgeDemo,
  semanticRibbonBadgeDemo,
]
