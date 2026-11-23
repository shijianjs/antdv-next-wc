import type {DemoDefinition} from '../../docs/demo/types'
import {semanticPopconfirmDemo} from './_semantic'
import {asyncPopconfirmDemo} from './async'
import {basicPopconfirmDemo} from './basic'
import {dynamicTriggerPopconfirmDemo} from './dynamic-trigger'
import {iconPopconfirmDemo} from './icon'
import {localePopconfirmDemo} from './locale'
import {placementPopconfirmDemo} from './placement'
import {promisePopconfirmDemo} from './promise'
import {shiftPopconfirmDemo} from './shift'
import {styleClassPopconfirmDemo} from './style-class'
import './popconfirm-demo.css'

export const popconfirmDemos: DemoDefinition[] = [
  basicPopconfirmDemo,
  localePopconfirmDemo,
  placementPopconfirmDemo,
  shiftPopconfirmDemo,
  dynamicTriggerPopconfirmDemo,
  iconPopconfirmDemo,
  asyncPopconfirmDemo,
  promisePopconfirmDemo,
  styleClassPopconfirmDemo,
  semanticPopconfirmDemo,
]
