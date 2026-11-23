import { basicDescriptionsDemo } from './basic'
import { blockDescriptionsDemo } from './block'
import { borderDescriptionsDemo } from './border'
import { responsiveDescriptionsDemo } from './responsive'
import { semanticDescriptionsDemo } from './semantic'
import { sfcDescriptionsDemo } from './sfc'
import { sizeDescriptionsDemo } from './size'
import { styleClassDescriptionsDemo } from './style-class'
import { verticalBorderDescriptionsDemo } from './vertical-border'
import { verticalDescriptionsDemo } from './vertical'
import type { DemoDefinition } from '../../docs/demo/types'

export const descriptionsDemos: DemoDefinition[] = [
  basicDescriptionsDemo,
  borderDescriptionsDemo,
  sizeDescriptionsDemo,
  responsiveDescriptionsDemo,
  verticalDescriptionsDemo,
  verticalBorderDescriptionsDemo,
  sfcDescriptionsDemo,
  styleClassDescriptionsDemo,
  blockDescriptionsDemo,
  semanticDescriptionsDemo,
]
