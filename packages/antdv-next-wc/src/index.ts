import './antdwc.css';

export * from './core/config';
export * from './core/content';
export {defineAntdwcElement, EVENT_PREFIX} from './core/createElement';
export type {AntdwcComponentProps, AntdwcElementOptions} from './core/createElement';
export type {AntdwcElement} from './elements/_define';
export * from './elements';
export {antdwcMessage} from './services/message';
export {antdwcModal} from './services/modal';
export {antdwcNotification} from './services/notification';
