import type {DemoDefinition} from '../../docs/demo/types'
import {semanticResultDemo} from './_semantic'
import {unauthorizedResultDemo} from './403'
import {notFoundResultDemo} from './404'
import {serverErrorResultDemo} from './500'
import {customIconResultDemo} from './customIcon'
import {errorResultDemo} from './error'
import {infoResultDemo} from './info'
import {styleClassResultDemo} from './style-class'
import {successResultDemo} from './success'
import {warningResultDemo} from './warning'
import './result-demo.css'

export const resultDemos: DemoDefinition[] = [
  successResultDemo,
  infoResultDemo,
  warningResultDemo,
  unauthorizedResultDemo,
  notFoundResultDemo,
  serverErrorResultDemo,
  errorResultDemo,
  customIconResultDemo,
  styleClassResultDemo,
  semanticResultDemo,
]
