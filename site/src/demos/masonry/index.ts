import type {DemoDefinition} from '../../docs/demo/types'
import {semanticMasonryDemo} from './_semantic'
import {basicMasonryDemo} from './basic'
import {dynamicMasonryDemo} from './dynamic'
import {freshMasonryDemo} from './fresh'
import {imageMasonryDemo} from './image'
import {responsiveMasonryDemo} from './responsive'
import {styleClassMasonryDemo} from './style-class'
import './masonry-demo.css'

export const masonryDemos: DemoDefinition[] = [
  basicMasonryDemo,
  responsiveMasonryDemo,
  imageMasonryDemo,
  dynamicMasonryDemo,
  styleClassMasonryDemo,
  freshMasonryDemo,
  semanticMasonryDemo,
]
