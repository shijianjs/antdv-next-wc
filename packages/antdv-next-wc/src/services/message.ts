import type {ArgsProps, ConfigOptions, MessageType, TypeOpen} from 'antdv-next/dist/message/interface';
import type useMessage from 'antdv-next/dist/message/useMessage';
import message from 'antdv-next/dist/message/index';

/**
 * The static message API, narrowed to a nameable interface so declaration
 * emission does not fail on antdv-next's internal `BaseMethods`.
 */
export interface AntdwcMessageService {
  open: (config: ArgsProps) => MessageType;
  destroy: (key?: string | number) => void;
  config: (config: ConfigOptions) => void;
  useMessage: typeof useMessage;
  info: TypeOpen;
  success: TypeOpen;
  error: TypeOpen;
  warning: TypeOpen;
  loading: TypeOpen;
}

/**
 * Framework-neutral message service. antdv-next's `message` renders its own
 * holder into `document.body` and injects styles into `document.head`, so it
 * works from plain DOM (and any framework) without mounting a Vue app.
 */
export const antdwcMessage: AntdwcMessageService = message;
