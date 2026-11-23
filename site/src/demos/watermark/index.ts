import type {DemoDefinition} from '../../docs/demo/types'
import {basicWatermarkDemo} from './basic'
import {customWatermarkDemo} from './custom'
import {imageWatermarkDemo} from './image'
import {multiLineWatermarkDemo} from './multi-line'
import {portalWatermarkDemo} from './portal'
import './watermark-demo.css'

export const watermarkDemos: DemoDefinition[] = [
  basicWatermarkDemo,
  multiLineWatermarkDemo,
  imageWatermarkDemo,
  customWatermarkDemo,
  portalWatermarkDemo,
]
