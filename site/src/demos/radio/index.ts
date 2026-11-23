import type { DemoDefinition } from '../../docs/demo/types'
import { basicRadioDemo } from './basic'
import { disabledRadioDemo } from './disabled'
import { radioGroupDemo } from './radiogroup'
import { radioGroupMoreDemo } from './radiogroup-more'
import { radioGroupBlockDemo } from './radiogroup-block'
import { radioGroupOptionsDemo } from './radiogroup-options'
import { radioButtonDemo } from './radiobutton'
import { radioGroupNameDemo } from './radiogroup-with-name'
import { radioSizeDemo } from './radiogroup-size'
import { radioButtonSolidDemo } from './radiobutton-solid'
import { radioSemanticDemo } from './_semantic'
import { radioGroupSemanticDemo } from './_semantic_group'
import './radio-demo.css'

export const radioDemos: DemoDefinition[] = [
  basicRadioDemo,
  disabledRadioDemo,
  radioGroupDemo,
  radioGroupMoreDemo,
  radioGroupBlockDemo,
  radioGroupOptionsDemo,
  radioButtonDemo,
  radioGroupNameDemo,
  radioSizeDemo,
  radioButtonSolidDemo,
  radioSemanticDemo,
  radioGroupSemanticDemo,
]
