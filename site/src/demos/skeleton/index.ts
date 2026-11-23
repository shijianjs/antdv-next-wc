import type {DemoDefinition} from '../../docs/demo/types'
import {semanticElementSkeletonDemo} from './_semantic_element'
import {semanticSkeletonDemo} from './_semantic'
import {activeSkeletonDemo} from './active'
import {basicSkeletonDemo} from './basic'
import {childrenSkeletonDemo} from './children'
import {complexSkeletonDemo} from './complex'
import {elementSkeletonDemo} from './element'
import {styleClassSkeletonDemo} from './style-class'
import './skeleton-demo.css'

export const skeletonDemos: DemoDefinition[] = [
  basicSkeletonDemo,
  complexSkeletonDemo,
  activeSkeletonDemo,
  elementSkeletonDemo,
  childrenSkeletonDemo,
  styleClassSkeletonDemo,
  semanticSkeletonDemo,
  semanticElementSkeletonDemo,
]
