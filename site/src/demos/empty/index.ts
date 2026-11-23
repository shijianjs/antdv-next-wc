import { basicEmptyDemo } from './basic'
import { configProviderEmptyDemo } from './config-provider'
import { customizeEmptyDemo } from './customize'
import { descriptionEmptyDemo } from './description'
import { semanticEmptyDemo } from './semantic'
import { simpleEmptyDemo } from './simple'
import { styleClassEmptyDemo } from './style-class'
import type { DemoDefinition } from '../../docs/demo/types'

export const emptyDemos: DemoDefinition[] = [
  basicEmptyDemo,
  simpleEmptyDemo,
  customizeEmptyDemo,
  configProviderEmptyDemo,
  styleClassEmptyDemo,
  descriptionEmptyDemo,
  semanticEmptyDemo,
]
