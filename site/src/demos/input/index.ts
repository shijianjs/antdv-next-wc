import { basicInputDemo } from './basic'
import { passwordInputDemo } from './password'
import { searchInputDemo } from './search'
import { sizeInputDemo } from './size'
import type { DemoDefinition } from '../../docs/demo/types'

export const inputDemos: DemoDefinition[] = [
  basicInputDemo,
  sizeInputDemo,
  searchInputDemo,
  passwordInputDemo,
]
