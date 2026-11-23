import type {DemoDefinition} from '../../docs/demo/types'
import {semanticTypographyDemo} from './_semantic'
import {basicTypographyDemo} from './basic'
import {copyableTypographyDemo} from './copyable'
import {editableTypographyDemo} from './editable'
import {ellipsisTypographyDemo} from './ellipsis'
import {ellipsisControlledTypographyDemo} from './ellipsis-controlled'
import {ellipsisMiddleTypographyDemo} from './ellipsis-middle'
import {shimmerTypographyDemo} from './shimmer'
import {suffixTypographyDemo} from './suffix'
import {textTypographyDemo} from './text'
import {titleTypographyDemo} from './title'

export const typographyDemos: DemoDefinition[] = [
  basicTypographyDemo,
  copyableTypographyDemo,
  editableTypographyDemo,
  ellipsisControlledTypographyDemo,
  ellipsisMiddleTypographyDemo,
  ellipsisTypographyDemo,
  shimmerTypographyDemo,
  suffixTypographyDemo,
  textTypographyDemo,
  titleTypographyDemo,
  semanticTypographyDemo,
]
