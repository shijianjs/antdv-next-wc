import type {DemoDefinition} from '../../docs/demo/types'
import {
  basicImageDemo,
  controlledImageDemo,
  fallbackImageDemo,
  imageRenderImageDemo,
  maskImageDemo,
  placeholderImageDemo,
  previewGroupImageDemo,
  previewGroupVisibleImageDemo,
  previewSrcImageDemo,
  toolbarImageDemo,
} from './basics'
import {nestedImageDemo} from './nested'
import {semanticImageDemo, styleClassImageDemo} from './style'
import './image-demo.css'

/** Catalog order: basic → fallback → … → nested → _semantic. */
export const imageDemos: DemoDefinition[] = [
  basicImageDemo,
  fallbackImageDemo,
  placeholderImageDemo,
  previewGroupImageDemo,
  previewGroupVisibleImageDemo,
  previewSrcImageDemo,
  controlledImageDemo,
  toolbarImageDemo,
  imageRenderImageDemo,
  maskImageDemo,
  styleClassImageDemo,
  nestedImageDemo,
  semanticImageDemo,
]
