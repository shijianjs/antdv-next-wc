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

/** Local SVG thumbnails keep every upload demo offline. */
export function thumb(label: string, background: string, width = 240, height = 160): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${background}"/><stop offset="1" stop-color="${background}bb"/></linearGradient></defs>
<rect width="${width}" height="${height}" fill="url(#g)"/>
<circle cx="${width - 36}" cy="34" r="18" fill="#ffffff" opacity="0.22"/>
<rect x="18" y="${height - 42}" width="${Math.round(width / 2)}" height="8" rx="4" fill="#ffffff" opacity="0.4"/>
<text x="18" y="${Math.round(height / 2)}" fill="#ffffff" font-family="sans-serif" font-size="${Math.round(height / 6)}" font-weight="600">${label}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const avatarSrc = thumb('A', '#1677ff', 320, 320);
export const landscapeSrc = thumb('Image', '#1677ff');
export const sunsetSrc = thumb('Sunset', '#fa8c16');
export const forestSrc = thumb('Forest', '#52c41a');
export const violetSrc = thumb('Violet', '#722ed1');
export const videoSrc = thumb('VIDEO', '#141414', 320, 180);
export const cropSrc = thumb('Crop', '#13c2c2');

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
