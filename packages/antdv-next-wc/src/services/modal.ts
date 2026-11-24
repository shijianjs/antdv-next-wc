import type {ConfigUpdate, ModalFunc} from 'antdv-next/dist/modal/confirm';
import type {ModalFuncProps} from 'antdv-next/dist/modal/interface';
import modal from 'antdv-next/dist/modal/index';

/** The instance returned by a modal service call. */
export interface AntdwcModalInstance {
  destroy: () => void;
  update: (configUpdate: ConfigUpdate) => void;
}

/** The static modal API, narrowed to a nameable interface. */
export interface AntdwcModalService {
  confirm: ModalFunc;
  info: ModalFunc;
  success: ModalFunc;
  error: ModalFunc;
  warning: ModalFunc;
  warn: ModalFunc;
  destroyAll: () => void;
  config: (config: {rootPrefixCls: string}) => void;
}

/**
 * Framework-neutral modal service. antd-next's static modal mounts its holder
 * on `document.body` and injects styles into `document.head`, so confirmation
 * dialogs can be opened from plain DOM without a Vue app or a shadow root.
 */
export const antdwcModal: AntdwcModalService = modal as unknown as AntdwcModalService;

export type {ModalFunc, ModalFuncProps};
