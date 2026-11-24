import {create} from '../../dom';

export interface TransferRecord {
  key: string;
  title: string;
  description: string;
  disabled?: boolean;
  tag?: string;
}

export type TransferHost = HTMLElementTagNameMap['antdwc-transfer'];

export function records(
  count: number,
  options: {prefix?: string; disabledEvery?: number; chosen?: (index: number) => boolean; tags?: string[]} = {},
): TransferRecord[] {
  const prefix = options.prefix ?? 'content';
  return Array.from({length: count}, (_, index) => ({
    key: String(index),
    title: `${prefix}${index + 1}`,
    description: `description of ${prefix}${index + 1}`,
    disabled: options.disabledEvery ? index % options.disabledEvery === 0 : undefined,
    tag: options.tags?.[index % options.tags.length],
  }));
}

export function targetKeys(data: TransferRecord[], predicate: (index: number) => boolean): string[] {
  return data.filter((_, index) => predicate(index)).map((item) => item.key);
}

export function transfer(
  configure?: (host: TransferHost) => void,
): TransferHost {
  return create('antdwc-transfer', (host) => {
    configure?.(host);
  });
}

export function button(label: string): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (host) => {
    host.textContent = label;
  });
}

export function stateLine(): HTMLParagraphElement {
  return create('p', (host) => {
    host.className = 'transfer-demo-state';
    host.textContent = '等待操作';
  });
}

export function stack(): HTMLDivElement {
  return create('div', (host) => {
    host.className = 'transfer-demo-stack';
  });
}

/** Keep `targetKeys` in sync and mirror move direction / count outside the shadow. */
export function followChanges(host: TransferHost, output: HTMLParagraphElement): void {
  host.addEventListener('antdwc-change', (event) => {
    const [keys, direction, moveKeys] = (event as CustomEvent).detail as [string[], string, string[]];
    host.targetKeys = keys;
    output.textContent = `change: ${direction}, targetKeys=${keys.length}, moveKeys=${moveKeys.length}`;
  });
  host.addEventListener('antdwc-selectChange', (event) => {
    const detail = (event as CustomEvent).detail as [string[], string[]];
    host.selectedKeys = [...detail[0], ...detail[1]];
    output.textContent = `selectChange: source=${detail[0].length}, target=${detail[1].length}`;
  });
}
