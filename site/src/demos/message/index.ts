import {customStyleMessageDemo} from './custom-style'
import {durationMessageDemo} from './duration'
import {hooksMessageDemo} from './hooks'
import {infoMessageDemo} from './info'
import {loadingMessageDemo} from './loading'
import {otherMessageDemo} from './other'
import {semanticMessageDemo} from './semantic'
import {stackMessageDemo} from './stack'
import {styleClassMessageDemo} from './style-class'
import {thenableMessageDemo} from './thenable'
import {updateMessageDemo} from './update'
import type {DemoDefinition} from '../../docs/demo/types'

export const messageDemos: DemoDefinition[] = [
  hooksMessageDemo,
  otherMessageDemo,
  durationMessageDemo,
  stackMessageDemo,
  loadingMessageDemo,
  thenableMessageDemo,
  customStyleMessageDemo,
  styleClassMessageDemo,
  updateMessageDemo,
  infoMessageDemo,
  semanticMessageDemo,
]
