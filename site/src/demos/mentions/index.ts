import { allowClearMentionsDemo } from './allow-clear'
import { asyncMentionsDemo } from './async'
import { autoSizeMentionsDemo } from './auto-size'
import { autosizeTextareaMentionsDemo } from './autosize-textarea-debug'
import { basicMentionsDemo } from './basic'
import { formMentionsDemo } from './form'
import { placementMentionsDemo } from './placement'
import { popupRenderMentionsDemo } from './popup-render'
import { prefixMentionsDemo } from './prefix'
import { readonlyMentionsDemo } from './readonly'
import { semanticMentionsDemo } from './semantic'
import { sizeMentionsDemo } from './size'
import { statusMentionsDemo } from './status'
import { styleClassMentionsDemo } from './style-class'
import { variantMentionsDemo } from './variant'
import type { DemoDefinition } from '../../docs/demo/types'

export const mentionsDemos: DemoDefinition[] = [
  basicMentionsDemo,
  sizeMentionsDemo,
  variantMentionsDemo,
  asyncMentionsDemo,
  formMentionsDemo,
  prefixMentionsDemo,
  readonlyMentionsDemo,
  placementMentionsDemo,
  popupRenderMentionsDemo,
  allowClearMentionsDemo,
  autoSizeMentionsDemo,
  statusMentionsDemo,
  styleClassMentionsDemo,
  autosizeTextareaMentionsDemo,
  semanticMentionsDemo,
]
