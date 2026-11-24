import {asyncModalDemo} from './async'
import {basicModalDemo} from './basic'
import {buttonPropsModalDemo} from './button-props'
import {confirmModalDemo} from './confirm'
import {confirmRouterModalDemo} from './confirm-router'
import {footerModalDemo} from './footer'
import {footerRenderModalDemo} from './footer-render'
import {hooksModalDemo} from './hooks'
import {loadingModalDemo} from './loading'
import {localeModalDemo} from './locale'
import {manualModalDemo} from './manual'
import {maskModalDemo} from './mask'
import {modalRenderDemo} from './modal-render'
import {positionModalDemo} from './position'
import {semanticModalDemo} from './semantic'
import {staticInfoModalDemo} from './static-info'
import {styleClassModalDemo} from './style-class'
import {widthModalDemo} from './width'
import type {DemoDefinition} from '../../docs/demo/types'

export const modalDemos: DemoDefinition[] = [
  basicModalDemo,
  asyncModalDemo,
  footerModalDemo,
  maskModalDemo,
  loadingModalDemo,
  footerRenderModalDemo,
  hooksModalDemo,
  localeModalDemo,
  manualModalDemo,
  positionModalDemo,
  buttonPropsModalDemo,
  modalRenderDemo,
  widthModalDemo,
  staticInfoModalDemo,
  confirmModalDemo,
  confirmRouterModalDemo,
  styleClassModalDemo,
  semanticModalDemo,
]
