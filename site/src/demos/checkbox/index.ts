import { basicCheckboxDemo } from './basic'
import { checkAllCheckboxDemo } from './check-all'
import { controllerCheckboxDemo } from './controller'
import { disabledCheckboxDemo } from './disabled'
import { groupCheckboxDemo } from './group'
import { layoutCheckboxDemo } from './layout'
import { semanticCheckboxDemo } from './semantic'
import { semanticGroupCheckboxDemo } from './semantic-group'
import { styleClassCheckboxDemo } from './style-class'
import type { DemoDefinition } from '../../docs/demo/types'

export const checkboxDemos: DemoDefinition[] = [
  basicCheckboxDemo,
  disabledCheckboxDemo,
  controllerCheckboxDemo,
  groupCheckboxDemo,
  checkAllCheckboxDemo,
  layoutCheckboxDemo,
  styleClassCheckboxDemo,
  semanticCheckboxDemo,
  semanticGroupCheckboxDemo,
]
