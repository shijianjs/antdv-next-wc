import {antdwcMessage, antdwcModal, antdwcNotification} from 'antdv-next-wc'
import datePickerEn from 'antdv-next/dist/date-picker/locale/en_US'
import dayjs from 'dayjs'
import {h} from 'vue'
import {HolidayUtil, Lunar} from 'lunar-typescript'

declare global {
  interface Window {
    antdwcMessage: typeof antdwcMessage
    antdwcModal: typeof antdwcModal
    antdwcNotification: typeof antdwcNotification
    antdwcDatePickerEn: typeof datePickerEn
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
 * confirmation dialogs without needing a Vue app. The English DatePicker
 * locale is exposed because `locale` needs the full month/weekday tables; the
 * Buddhist-era demo overrides only its `lang` fields.
 */
export function installDemoGlobals(): void {
  Object.assign(window, {
    antdwcMessage,
    antdwcModal,
    antdwcNotification,
    antdwcDatePickerEn: datePickerEn,
    dayjs,
    h,
    Lunar,
    HolidayUtil,
  })
}
