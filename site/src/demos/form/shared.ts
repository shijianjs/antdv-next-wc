import type {AntdwcFormController, AntdwcFormRule} from '../../../../packages/antdv-next-wc/src/elements/form';
import {create} from '../../dom';

export type FormHost = HTMLElementTagNameMap['antdwc-form'];
export type FormItemHost = HTMLElementTagNameMap['antdwc-form-item'];
export type InputHost = HTMLElementTagNameMap['antdwc-input'];
export type SelectHost = HTMLElementTagNameMap['antdwc-select'];
export type ButtonHost = HTMLElementTagNameMap['antdwc-button'];

export interface FieldOptions {
  label?: string;
  name?: string | Array<string | number>;
  rules?: AntdwcFormRule[];
  required?: boolean;
  validateTrigger?: string | string[] | boolean;
  validateStatus?: string;
  help?: string;
  hasFeedback?: boolean;
  layout?: string;
  labelCol?: Record<string, any>;
  wrapperCol?: Record<string, any>;
}

export interface FormOptions {
  layout?: 'horizontal' | 'vertical' | 'inline';
  labelCol?: Record<string, any>;
  wrapperCol?: Record<string, any>;
  colon?: boolean;
  validateMessages?: Record<string, any>;
  maxWidth?: number;
}

export function form(options: FormOptions = {}, children: HTMLElement[] = []): FormHost {
  const items = children.filter(
    (child): child is FormItemHost => child.tagName === 'ANTDWC-FORM-ITEM',
  );
  const host = create('antdwc-form', (element) => {
    element.layout = options.layout ?? 'horizontal';
    if (options.labelCol) element.labelCol = options.labelCol;
    if (options.wrapperCol) element.wrapperCol = options.wrapperCol;
    if (options.colon !== undefined) element.colon = options.colon;
    if (options.validateMessages) element.validateMessages = options.validateMessages;
    element.style.display = 'block';
    element.style.maxWidth = `${options.maxWidth ?? 600}px`;
    element.append(...children);
  });
  connectFields(host, ...items);
  return host;
}

/** Bind fields once the form publishes its controller. Safe to call late. */
export function connectFields(host: FormHost, ...items: FormItemHost[]): void {
  const controller = (host as unknown as {controller?: AntdwcFormController}).controller;
  if (controller) {
    for (const item of items) setController(item, controller);
    return;
  }
  host.addEventListener(
    'antdwc-controller-ready',
    (event) => {
      const detail = (event as CustomEvent<AntdwcFormController>).detail;
      for (const item of items) setController(item, detail);
    },
    {once: false},
  );
}

export function setController(item: FormItemHost, controller: AntdwcFormController): void {
  (item as unknown as {controller?: AntdwcFormController}).controller = controller;
}

export function field(options: FieldOptions, ...controls: Array<Node | string>): FormItemHost {
  return create('antdwc-form-item', (element) => {
    if (options.label) element.label = options.label;
    if (options.name !== undefined) element.name = options.name;
    if (options.rules) element.rules = options.rules;
    if (options.required || options.rules?.some(rule => Boolean(rule && rule.required))) {
      element.required = true;
    }
    if (options.validateTrigger !== undefined) element.validateTrigger = options.validateTrigger;
    if (options.validateStatus) element.validateStatus = options.validateStatus;
    if (options.help) element.help = options.help;
    if (options.hasFeedback) element.hasFeedback = true;
    if (options.layout) element.layout = options.layout;
    if (options.labelCol) element.labelCol = options.labelCol;
    if (options.wrapperCol) element.wrapperCol = options.wrapperCol;
    element.style.display = 'block';
    element.append(...controls);
  });
}

export function input(placeholder = '', value = ''): InputHost {
  return create('antdwc-input', (element) => {
    element.placeholder = placeholder;
    if (value) element.value = value;
  });
}

export function password(placeholder = '', value = ''): InputHost {
  return create('antdwc-input-password', (element) => {
    element.placeholder = placeholder;
    if (value) element.value = value;
  });
}

export function textarea(placeholder = '', value = '', rows = 3): HTMLElementTagNameMap['antdwc-textarea'] {
  return create('antdwc-textarea', (element) => {
    element.placeholder = placeholder;
    if (value) element.value = value;
    element.rows = rows;
  });
}

export function numberInput(value?: number, min?: number, max?: number): HTMLElementTagNameMap['antdwc-input-number'] {
  return create('antdwc-input-number', (element) => {
    if (value !== undefined) element.value = value;
    if (min !== undefined) element.min = min;
    if (max !== undefined) element.max = max;
    element.style.width = '100%';
  });
}

export function select(
  options: Array<{label: string; value: string | number}>,
  value?: string | number | Array<string | number>,
  mode?: 'multiple',
  placeholder = '',
): SelectHost {
  return create('antdwc-select', (element) => {
    element.options = options;
    if (value !== undefined) element.value = value;
    if (mode) element.mode = mode;
    if (placeholder) element.placeholder = placeholder;
    element.style.width = '100%';
  });
}

export function switchControl(checked = false): HTMLElementTagNameMap['antdwc-switch'] {
  return create('antdwc-switch', (element) => {
    element.checked = checked;
  });
}

export function checkbox(label: string, checked = false): HTMLElementTagNameMap['antdwc-checkbox'] {
  return create('antdwc-checkbox', (element) => {
    element.checked = checked;
    element.textContent = label;
  });
}

export function checkboxGroup(
  options: Array<{label: string; value: string; disabled?: boolean}>,
  value: string[] = [],
): HTMLElementTagNameMap['antdwc-checkbox-group'] {
  return create('antdwc-checkbox-group', (element) => {
    element.options = options;
    element.value = value;
  });
}

export function radioGroup(
  options: Array<{label: string; value: string | number | boolean}>,
  value?: string | number | boolean,
): HTMLElementTagNameMap['antdwc-radio-group'] {
  return create('antdwc-radio-group', (element) => {
    element.options = options;
    if (value !== undefined) element.value = value;
  });
}

export function radioButtons(
  options: Array<{label: string; value: string | number | boolean}>,
  value?: string | number | boolean,
): HTMLElementTagNameMap['antdwc-radio-group'] {
  return create('antdwc-radio-group', (element) => {
    element.options = options;
    element.optionType = 'button';
    if (value !== undefined) element.value = value;
  });
}

export function button(
  label: string,
  onClick?: () => void,
  type: 'default' | 'primary' | 'dashed' | 'link' = 'default',
  block = false,
): ButtonHost {
  return create('antdwc-button', (element) => {
    element.type = type;
    element.textContent = label;
    if (block) {
      element.block = true;
      element.style.width = '100%';
    }
    if (onClick) element.addEventListener('click', onClick);
  });
}

export function submitButton(label = 'Submit'): ButtonHost {
  const element = button(label, undefined, 'primary');
  element.addEventListener('click', () => {
    const host = element.closest('antdwc-form') as FormHost | null;
    if (host) void validateForm(host);
  });
  return element;
}

export function note(text: string): HTMLParagraphElement {
  return create('p', (element) => {
    element.className = 'form-demo-note';
    element.textContent = text;
  });
}

export function stack(className = 'form-demo-stack'): HTMLDivElement {
  return create('div', (element) => {
    element.className = className;
  });
}

export function output(initial = 'submit to inspect values'): HTMLPreElement {
  return create('pre', (element) => {
    element.className = 'form-demo-output';
    element.textContent = initial;
  });
}

/** Reflect validate() results without coupling each demo to its own state. */
export function followForm(host: FormHost, target: HTMLElement): void {
  host.addEventListener('antdwc-finish', (event) => {
    const detail = (event as CustomEvent).detail as {values: unknown};
    target.textContent = `valid\n${JSON.stringify(detail.values, null, 2)}`;
  });
  host.addEventListener('antdwc-finish-failed', (event) => {
    const detail = (event as CustomEvent).detail as {values: unknown; errors: Array<{message: string}>};
    target.textContent = `invalid\n${JSON.stringify(detail.values, null, 2)}\n${detail.errors
      .map(error => error.message)
      .join('\n')}`;
  });
}

export function controlValueOf(control: HTMLElement): unknown {
  const holder = control as unknown as {value?: unknown; checked?: boolean};
  return holder.checked ?? holder.value;
}

/** Programmatic updates use the same events as user input, so fields stay in sync. */
export function setControlValue(control: HTMLElement, value: unknown): void {
  if (control.tagName === 'ANTDWC-SWITCH' || control.tagName === 'ANTDWC-CHECKBOX') {
    (control as unknown as {checked?: boolean}).checked = Boolean(value);
    control.dispatchEvent(
      new CustomEvent('antdwc-update-checked', {detail: Boolean(value), bubbles: true, composed: true}),
    );
    return;
  }
  (control as unknown as {value?: unknown}).value = value;
  control.dispatchEvent(
    new CustomEvent('antdwc-update-value', {detail: value, bubbles: true, composed: true}),
  );
}

export function cloneValues(value: unknown): unknown {
  return JSON.parse(JSON.stringify(value));
}

export function validateForm(host: FormHost): Promise<{
  values: Record<string, unknown>;
  errors: Array<{message: string}>;
  valid: boolean;
}> {
  return (host as unknown as {validate: () => Promise<any>}).validate();
}

export function resetForm(host: FormHost): void {
  (host as unknown as {resetFields?: () => void}).resetFields?.();
}

export function readValues(host: FormHost): Record<string, unknown> {
  return (host as unknown as {getFieldsValue?: () => Record<string, unknown>}).getFieldsValue?.() ?? {};
}

export function formCard(title: string, ...children: Array<Node | string>): HTMLElementTagNameMap['antdwc-card'] {
  return create('antdwc-card', (element) => {
    element.title = title;
    element.size = 'small';
    element.append(...children);
  });
}

export function row(...children: Array<Node | string>): HTMLDivElement {
  return create('div', (element) => {
    element.className = 'form-demo-row';
    element.append(...children);
  });
}

export function alert(title: string, type: 'info' | 'success' | 'warning' | 'error' = 'info'): HTMLElementTagNameMap['antdwc-alert'] {
  return create('antdwc-alert', (element) => {
    element.title = title;
    element.type = type;
    element.showIcon = true;
  });
}

export function datePicker(showTime = false, picker?: 'month'): HTMLElementTagNameMap['antdwc-date-picker'] {
  return create('antdwc-date-picker', (element) => {
    element.style.width = '100%';
    if (showTime) (element as unknown as {showTime?: boolean}).showTime = true;
    if (picker) (element as unknown as {picker?: string}).picker = picker;
  });
}

export function rangePicker(showTime = false): HTMLElementTagNameMap['antdwc-range-picker'] {
  return create('antdwc-range-picker', (element) => {
    element.style.width = '100%';
    if (showTime) (element as unknown as {showTime?: boolean}).showTime = true;
  });
}

export function timePicker(): HTMLElementTagNameMap['antdwc-time-picker'] {
  return create('antdwc-time-picker', (element) => {
    element.style.width = '100%';
  });
}

export function autoComplete(
  options: Array<{value: string}>,
  value = '',
  placeholder = '',
): HTMLElementTagNameMap['antdwc-auto-complete'] {
  return create('antdwc-auto-complete', (element) => {
    element.options = options;
    element.value = value;
    element.placeholder = placeholder;
    element.append(input(placeholder, value));
  });
}

export function cascader(
  options: Array<Record<string, unknown>>,
  value?: Array<string | number>,
): HTMLElementTagNameMap['antdwc-cascader'] {
  return create('antdwc-cascader', (element) => {
    element.options = options;
    if (value) element.value = value;
    element.style.width = '100%';
  });
}

export function rate(value?: number): HTMLElementTagNameMap['antdwc-rate'] {
  return create('antdwc-rate', (element) => {
    if (value !== undefined) element.value = value;
  });
}

export function slider(
  value?: number,
  marks?: Record<number, string>,
): HTMLElementTagNameMap['antdwc-slider'] {
  return create('antdwc-slider', (element) => {
    if (value !== undefined) element.value = value;
    if (marks) element.marks = marks;
  });
}

export function compact(...children: Array<Node | string>): HTMLElementTagNameMap['antdwc-space-compact'] {
  return create('antdwc-space-compact', (element) => {
    element.block = true;
    element.append(...children);
  });
}

export function text(value: string, secondary = false): HTMLElementTagNameMap['antdwc-typography-text'] {
  return create('antdwc-typography-text', (element) => {
    element.textContent = value;
    if (secondary) element.type = 'secondary';
  });
}

export function deleteButton(onClick: () => void, label = '−'): HTMLButtonElement {
  return create('button', (element) => {
    element.type = 'button';
    element.className = 'form-demo-delete';
    element.textContent = label;
    element.addEventListener('click', onClick);
  });
}
