import type { DemoDefinition } from '../../docs/demo/types'
import { baseQrCodeDemo } from './base'
import { iconQrCodeDemo } from './icon'
import { statusQrCodeDemo } from './status'
import { customStatusQrCodeDemo } from './custom-status-render'
import { typeQrCodeDemo } from './type'
import { customSizeQrCodeDemo } from './custom-size'
import { customColorQrCodeDemo } from './custom-color'
import { downloadQrCodeDemo } from './download'
import { errorLevelQrCodeDemo } from './error-level'
import { popoverQrCodeDemo } from './popover'
import { styleClassQrCodeDemo } from './style-class'
import { semanticQrCodeDemo } from './_semantic'
import './qr-code-demo.css'

export const qrCodeDemos: DemoDefinition[] = [
  baseQrCodeDemo,
  iconQrCodeDemo,
  statusQrCodeDemo,
  customStatusQrCodeDemo,
  typeQrCodeDemo,
  customSizeQrCodeDemo,
  customColorQrCodeDemo,
  downloadQrCodeDemo,
  errorLevelQrCodeDemo,
  popoverQrCodeDemo,
  styleClassQrCodeDemo,
  semanticQrCodeDemo,
]
