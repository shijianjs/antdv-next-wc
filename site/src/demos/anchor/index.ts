import type {DemoDefinition} from '../../docs/demo/types'
import {semanticAnchorDemo} from './_semantic'
import {basicAnchorDemo} from './basic'
import {customizeHighlightAnchorDemo} from './customizeHighlight'
import {horizontalAnchorDemo} from './horizontal'
import {onChangeAnchorDemo} from './onChange'
import {onClickAnchorDemo} from './onClick'
import {replaceAnchorDemo} from './replace'
import {staticAnchorDemo} from './static'
import {styleClassAnchorDemo} from './style-class'
import {targetOffsetAnchorDemo} from './targetOffset'

export const anchorDemos: DemoDefinition[] = [
  basicAnchorDemo,
  horizontalAnchorDemo,
  staticAnchorDemo,
  onClickAnchorDemo,
  customizeHighlightAnchorDemo,
  targetOffsetAnchorDemo,
  onChangeAnchorDemo,
  replaceAnchorDemo,
  styleClassAnchorDemo,
  semanticAnchorDemo,
]
