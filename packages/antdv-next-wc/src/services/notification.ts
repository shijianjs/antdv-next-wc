import type {ArgsProps, GlobalConfigProps} from 'antdv-next/dist/notification/interface';
import type useNotification from 'antdv-next/dist/notification/useNotification';
import notification from 'antdv-next/dist/notification/index';

/** The static notification API, narrowed to a nameable interface. */
export interface AntdwcNotificationService {
  open: (config: ArgsProps) => void;
  destroy: (key?: string | number) => void;
  config: (config: GlobalConfigProps) => void;
  useNotification: typeof useNotification;
  success: (config: ArgsProps) => void;
  info: (config: ArgsProps) => void;
  warning: (config: ArgsProps) => void;
  error: (config: ArgsProps) => void;
}

/**
 * Framework-neutral notification service, mirroring `antdwcMessage`: the holder
 * is created on `document.body` and styles are injected into `document.head`,
 * so no Vue application is required to call it.
 */
export const antdwcNotification: AntdwcNotificationService = notification;
