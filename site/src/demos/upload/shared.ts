import {create} from '../../dom';

export type UploadStatus = 'uploading' | 'done' | 'error' | 'removed';

export interface UploadFileModel {
  uid: string;
  name: string;
  status?: UploadStatus;
  url?: string;
  thumbUrl?: string;
  percent?: number;
  size?: number;
  response?: unknown;
}

export type UploadHost = HTMLElementTagNameMap['antdwc-upload'];
export type UploadDraggerHost = HTMLElementTagNameMap['antdwc-upload-dragger'];

// Same remote photos as the upstream antdv-next upload demos.
const basicPhoto = 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png'
const photo1 = 'https://gw.alipayobjects.com/zos/antfincdn/LlvErxo8H9/photo-1503185912284-5271ff81b9a8.webp'
const photo2 = 'https://gw.alipayobjects.com/zos/antfincdn/cV16ZqzMjW/photo-1473091540282-9b846e7965e3.webp'
const photo3 = 'https://gw.alipayobjects.com/zos/antfincdn/x43I27A55%26/photo-1438109491414-7198515b166b.webp'

export const avatarSrc = basicPhoto
export const landscapeSrc = basicPhoto
export const sunsetSrc = photo2
export const forestSrc = photo3
export const violetSrc = photo1
export const videoSrc = basicPhoto
export const cropSrc = photo1

export const defaultFiles: UploadFileModel[] = [
  {
    uid: '1',
    name: 'xxx.png',
    status: 'uploading',
    url: landscapeSrc,
    percent: 33,
  },
  {uid: '2', name: 'yyy.png', status: 'done', url: sunsetSrc},
  {
    uid: '3',
    name: 'zzz.png',
    status: 'error',
    response: 'Server Error 500',
    url: forestSrc,
  },
];

export function fileList(files: UploadFileModel[]): UploadFileModel[] {
  return files.map((file) => ({...file}));
}

export function upload(configure?: (host: UploadHost) => void): UploadHost {
  return create('antdwc-upload', (host) => {
    host.beforeUpload = () => false;
    configure?.(host);
  });
}

export function dragger(
  configure?: (host: UploadDraggerHost) => void,
): UploadDraggerHost {
  return create('antdwc-upload-dragger', (host) => {
    host.beforeUpload = () => false;
    configure?.(host);
  });
}

export function button(
  label: string,
  onClick?: () => void,
  type: 'default' | 'primary' = 'default',
): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (host) => {
    host.type = type;
    host.textContent = label;
    if (onClick) host.addEventListener('click', onClick);
  });
}

export function trigger(label = 'Click to Upload'): HTMLElementTagNameMap['antdwc-button'] {
  return button(label);
}

export function pictureTrigger(label = 'Upload'): HTMLElement {
  return create('button', (host) => {
    host.type = 'button';
    host.className = 'upload-demo-trigger';
    host.append(
      create('span', (plus) => {
        plus.className = 'upload-demo-plus';
        plus.textContent = '+';
      }),
      create('div', (text) => {
        text.textContent = label;
      }),
    );
  });
}

export function stack(className = 'upload-demo-stack'): HTMLDivElement {
  return create('div', (host) => {
    host.className = className;
  });
}

export function stateLine(text = 'ready'): HTMLParagraphElement {
  return create('p', (host) => {
    host.className = 'upload-demo-state';
    host.textContent = text;
  });
}

export function note(text: string): HTMLParagraphElement {
  return create('p', (host) => {
    host.className = 'upload-demo-note';
    host.textContent = text;
  });
}

export function formRow(label: string, control: Node): HTMLElementTagNameMap['antdwc-form-item'] {
  return create('antdwc-form-item', (host) => {
    host.label = label;
    host.name = label.toLowerCase();
    host.append(control);
  });
}

/** Keep a controlled `fileList` in sync with the component's latest list. */
export function followFileList(
  host: UploadHost,
  output: HTMLElement,
  limit?: number,
): UploadFileModel[] {
  let current: UploadFileModel[] = [...((host.fileList as UploadFileModel[] | undefined) ?? [])];
  host.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail as {fileList?: UploadFileModel[]};
    const next = [...(detail.fileList ?? current)];
    current = limit ? next.slice(-limit) : next;
    host.fileList = current;
    const names = current.map(file => file.name).join(', ');
    output.textContent = `files: ${current.length}${names ? ` (${names})` : ''}`;
  });
  return current;
}
