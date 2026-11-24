import {antdwcMessage, antdwcModal, antdwcNotification} from 'antdv-next-wc'
import dayjs from 'dayjs'
import {h} from 'vue'
import {HolidayUtil, Lunar} from 'lunar-typescript'

declare global {
  interface Window {
    antdwcMessage: typeof antdwcMessage
    antdwcModal: typeof antdwcModal
    antdwcNotification: typeof antdwcNotification
    dayjs: typeof dayjs
    h: typeof h
    Lunar: typeof Lunar
    HolidayUtil: typeof HolidayUtil
  }
}

/**
 * Demo editors run through `new Function`, so libraries a snippet needs must
 * be reachable as globals. Calendar render props are the first case: Dayjs
 * values, VNodes for interactive headers, and lunar data for the lunar demo.
 * Message / Notification services are global too because their snippets call
 * the same `antdwcMessage` / `antdwcNotification` objects as the renderers.
 * Modal's static methods are exposed for the same reason: `antdwcModal` opens
 * confirmation dialogs without needing a Vue app.
 */
export function installDemoGlobals(): void {
  Object.assign(window, {antdwcMessage, antdwcModal, antdwcNotification, dayjs, h, Lunar, HolidayUtil})
}
