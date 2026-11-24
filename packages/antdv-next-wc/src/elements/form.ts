import FormItem from 'antdv-next/dist/form/FormItem/index';
import {validateRules} from 'antdv-next/dist/form/utils/validateUtil';

import {
  computed,
  defineComponent,
  h,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type PropType,
} from 'vue';

import {element, type AntdwcElement} from './_define';

export type AntdwcFormName = string | ReadonlyArray<string | number>;
export type AntdwcFormRule = Record<string, any>;

export interface AntdwcFormError {
  name: AntdwcFormName | undefined;
  message: string;
}

export interface AntdwcFormValidateResult {
  values: Record<string, any>;
  errors: AntdwcFormError[];
  valid: boolean;
}

/**
 * The contract a field publishes to `antdwc-form`. It is deliberately a plain
 * object, not a Vue context: passing it across a shadow boundary is just a
 * property assignment and never depends on DOM ancestry.
 */
export interface AntdwcFormField {
  readonly name: AntdwcFormName | undefined;
  getValue(): any;
  validate(): Promise<boolean>;
  reset(): void;
  getErrors(): string[];
  readonly element: HTMLElement;
}

export interface AntdwcFormController {
  readonly layout: string;
  readonly labelCol: Record<string, any> | undefined;
  readonly wrapperCol: Record<string, any> | undefined;
  readonly colon: boolean | undefined;
  readonly validateMessages: Record<string, any> | undefined;
  readonly fieldCount: number;
  registerField(field: AntdwcFormField): () => void;
  validate(): Promise<AntdwcFormValidateResult>;
  getFieldsValue(): Record<string, any>;
  getFieldValue(name: AntdwcFormName): any;
  resetFields(): void;
}

function normalizeNamePath(name: AntdwcFormName | undefined): Array<string | number> {
  if (name === undefined || name === null || name === '') return [];
  if (typeof name === 'string') return [name];
  return [...name];
}

function setByPath(target: Record<string, any>, path: Array<string | number>, value: any): void {
  let cursor: Record<string, any> = target;
  for (let index = 0; index < path.length - 1; index += 1) {
    const key = path[index]!;
    if (cursor[key] === null || typeof cursor[key] !== 'object') cursor[key] = {};
    cursor = cursor[key];
  }
  cursor[path[path.length - 1]!] = value;
}

function getByPath(source: Record<string, any>, path: Array<string | number>): any {
  let cursor: any = source;
  for (const key of path) {
    if (cursor === null || cursor === undefined) return undefined;
    cursor = cursor[key];
  }
  return cursor;
}

function applyControlStatus(control: HTMLElement, status: string): void {
  if (status) control.setAttribute('status', status);
  else control.removeAttribute('status');
}

function fieldControl(host: HTMLElement): HTMLElement | undefined {
  return Array.from(host.querySelectorAll<HTMLElement>('*')).find(
    node =>
      node.localName.startsWith('antdwc-') &&
      node.localName !== 'antdwc-form' &&
      node.localName !== 'antdwc-form-item',
  );
}

function readControlValue(host: HTMLElement): any {
  const control = fieldControl(host) as any;
  if (!control) return undefined;
  if ('value' in control) return control.value;
  return control.getAttribute('value') ?? undefined;
}

function writeControlValue(host: HTMLElement, value: any): void {
  const control = fieldControl(host) as any;
  if (!control) return;
  if ('value' in control) control.value = value ?? '';
  // Some wrapped controls expose `value` only as a prop that starts as
  // `undefined`; writing the prop is not enough to clear the DOM control
  // inside their own shadow root. The form item owns the reset semantics, so
  // reset the native control as well.
  const inner = control.shadowRoot?.querySelector('input, textarea') as
    | HTMLInputElement
    | HTMLTextAreaElement
    | null
    | undefined;
  if (inner) inner.value = value === undefined || value === null ? '' : String(value);
}

const FormBridge = defineComponent({
  name: 'AntdwcForm',
  inheritAttrs: false,
  props: {
    antdwcHost: {type: Object as PropType<HTMLElement>, default: null},
    layout: {type: String, default: 'horizontal'},
    labelCol: {type: Object as PropType<Record<string, any>>, default: undefined},
    wrapperCol: {type: Object as PropType<Record<string, any>>, default: undefined},
    colon: {type: Boolean, default: undefined},
    validateMessages: {type: Object as PropType<Record<string, any>>, default: undefined},
  },
  setup(props, {slots}) {
    const host = props.antdwcHost as HTMLElement;
    const fields = new Set<AntdwcFormField>();

    const controller: AntdwcFormController = {
      get layout() {
        return props.layout || 'horizontal';
      },
      get labelCol() {
        return props.labelCol;
      },
      get wrapperCol() {
        return props.wrapperCol;
      },
      get colon() {
        return props.colon;
      },
      get validateMessages() {
        return props.validateMessages;
      },
      get fieldCount() {
        return fields.size;
      },
      registerField(field) {
        fields.add(field);
        return () => {
          fields.delete(field);
        };
      },
      async validate() {
        const registered = Array.from(fields);
        await Promise.all(
          registered.map(async field => {
            await field.validate();
          }),
        );

        const errors: AntdwcFormError[] = registered.flatMap(field =>
          field.getErrors().map(message => ({name: field.name, message})),
        );
        const values = controller.getFieldsValue();
        const result: AntdwcFormValidateResult = {values, errors, valid: errors.length === 0};
        host.dispatchEvent(
          new CustomEvent(result.valid ? 'antdwc-finish' : 'antdwc-finish-failed', {
            detail: result,
            bubbles: true,
            composed: true,
          }),
        );
        return result;
      },
      getFieldsValue() {
        const values: Record<string, any> = {};
        for (const field of fields) {
          const path = normalizeNamePath(field.name);
          if (!path.length) continue;
          setByPath(values, path, field.getValue());
        }
        return values;
      },
      getFieldValue(name) {
        return getByPath(controller.getFieldsValue(), normalizeNamePath(name));
      },
      resetFields() {
        for (const field of fields) field.reset();
      },
    };

    Object.defineProperty(host, 'controller', {configurable: true, value: controller});
    Object.defineProperty(host, 'validate', {
      configurable: true,
      value: () => controller.validate(),
    });
    Object.defineProperty(host, 'resetFields', {
      configurable: true,
      value: () => controller.resetFields(),
    });
    Object.defineProperty(host, 'getFieldsValue', {
      configurable: true,
      value: () => controller.getFieldsValue(),
    });
    host.dispatchEvent(
      new CustomEvent<AntdwcFormController>('antdwc-controller-ready', {detail: controller}),
    );

    return () =>
      h(
        'form',
        {
          class: `ant-form ant-form-${controller.layout}`,
          style: {display: 'contents'},
          onSubmit(event: Event) {
            event.preventDefault();
            void controller.validate();
          },
        },
        slots.default ? slots.default() : undefined,
      );
  },
});

const FormItemBridge = defineComponent({
  name: 'AntdwcFormItem',
  inheritAttrs: false,
  props: {
    antdwcHost: {type: Object as PropType<HTMLElement>, default: null},
    controller: {type: Object as PropType<AntdwcFormController>, default: null},
    name: {type: [String, Array] as PropType<AntdwcFormName>, default: undefined},
    rules: {type: Array as PropType<AntdwcFormRule[]>, default: () => []},
    label: {type: String, default: ''},
    required: {type: Boolean, default: false},
    validateTrigger: {type: [String, Array, Boolean], default: 'change'},
    validateFirst: {type: [Boolean, String], default: false},
    validateStatus: {type: String, default: undefined},
    help: {type: String, default: ''},
    layout: {type: String, default: undefined},
    labelCol: {type: Object as PropType<Record<string, any>>, default: undefined},
    wrapperCol: {type: Object as PropType<Record<string, any>>, default: undefined},
    colon: {type: Boolean, default: undefined},
    hasFeedback: {type: Boolean, default: false},
  },
  setup(props, {slots}) {
    const host = props.antdwcHost as HTMLElement;
    const value = ref<any>(undefined);
    const initialValue = ref<any>(undefined);
    const errors = ref<string[]>([]);
    const validating = ref(false);
    const touched = ref(false);
    let unregister: (() => void) | undefined;

    const namePath = computed(() => normalizeNamePath(props.name));
    const layout = computed(() => props.layout ?? props.controller?.layout ?? 'horizontal');
    const labelCol = computed(() => props.labelCol ?? props.controller?.labelCol);
    const wrapperCol = computed(() => props.wrapperCol ?? props.controller?.wrapperCol);
    const colon = computed(() => props.colon ?? props.controller?.colon);
    const eventTriggers = computed(() => {
      const trigger = props.validateTrigger;
      if (trigger === false) return [] as string[];
      return (Array.isArray(trigger) ? trigger : [trigger ?? 'change']) as string[];
    });
    const status = computed(() => {
      if (errors.value.length) return 'error';
      return validating.value ? 'validating' : '';
    });
    const feedbackStatus = computed(() => props.validateStatus || status.value);
    const help = computed(() => errors.value[0] ?? props.help);

    function collectRules(trigger?: string): AntdwcFormRule[] {
      const declared = Array.isArray(props.rules) ? props.rules : [];
      const rules: AntdwcFormRule[] = [];
      if (props.required && !declared.some(rule => rule && rule.required)) {
        rules.push({required: true, message: `${props.label || '此字段'}为必填项`});
      }
      for (const rule of declared) {
        if (!rule || typeof rule !== 'object') continue;
        if (trigger) {
          const ruleTrigger = (rule as any).trigger;
          const triggerList = Array.isArray(ruleTrigger) ? ruleTrigger : [ruleTrigger];
          if (ruleTrigger && !triggerList.includes(trigger)) continue;
        }
        rules.push(rule);
      }
      return rules;
    }

    function syncControlStatus(): void {
      const control = fieldControl(host);
      if (control) applyControlStatus(control, status.value);
    }

    async function validate(triggerName?: string): Promise<boolean> {
      const rules = collectRules(triggerName);
      if (!rules.length) {
        errors.value = [];
        syncControlStatus();
        return true;
      }

      validating.value = true;
      try {
        const result = await validateRules(
          namePath.value.length ? [...namePath.value] : ['field'],
          value.value,
          rules as any,
          {
            triggerName: triggerName,
            validateMessages: props.controller?.validateMessages,
          },
          props.validateFirst as any,
        );
        errors.value = result.flatMap(item => item.errors ?? []);
      } catch (error) {
        errors.value = Array.isArray(error)
          ? error.flatMap(item => item?.errors ?? [])
          : [error instanceof Error ? error.message : String(error)];
      } finally {
        validating.value = false;
        syncControlStatus();
      }

      const ok = errors.value.length === 0;
      host.dispatchEvent(
        new CustomEvent('antdwc-validate', {
          detail: {name: props.name, value: value.value, errors: [...errors.value], valid: ok},
          bubbles: true,
          composed: true,
        }),
      );
      return ok;
    }

    async function validateOnly(): Promise<boolean> {
      const previousErrors = [...errors.value];
      const previousValidating = validating.value;
      const ok = await validate();
      errors.value = previousErrors;
      validating.value = previousValidating;
      syncControlStatus();
      return ok;
    }

    function reset(): void {
      value.value = initialValue.value;
      errors.value = [];
      validating.value = false;
      touched.value = false;
      writeControlValue(host, initialValue.value);
      syncControlStatus();
    }

    function handleValue(event: Event): void {
      value.value = (event as CustomEvent).detail;
      touched.value = true;
      if (eventTriggers.value.includes('change')) void validate('change');
    }

    function handleBlur(): void {
      touched.value = true;
      if (eventTriggers.value.includes('blur')) void validate('blur');
    }

    async function hydrateFromControl(): Promise<void> {
      await nextTick();
      const current = readControlValue(host);
      if (initialValue.value === undefined && current !== undefined) {
        initialValue.value = current;
        if (value.value === undefined) value.value = current;
      }
      syncControlStatus();
    }

    const field: AntdwcFormField = {
      get name() {
        return props.name;
      },
      get element() {
        return host;
      },
      getValue: () => value.value,
      validate: () => validate(),
      reset,
      getErrors: () => [...errors.value],
    };

    Object.defineProperty(host, 'validate', {configurable: true, value: () => validate()});
    Object.defineProperty(host, 'validateOnly', {configurable: true, value: () => validateOnly()});
    Object.defineProperty(host, 'reset', {configurable: true, value: reset});
    Object.defineProperty(host, 'getValue', {configurable: true, value: () => value.value});
    Object.defineProperty(host, 'getErrors', {
      configurable: true,
      value: () => [...errors.value],
    });
    Object.defineProperty(host, 'getFieldStatus', {
      configurable: true,
      value: () => ({touched: touched.value, validating: validating.value, errors: [...errors.value]}),
    });

    watch(
      [() => props.controller, () => namePath.value.length],
      ([controller]) => {
        unregister?.();
        unregister = undefined;
        if (controller && namePath.value.length) unregister = controller.registerField(field);
      },
      {immediate: true},
    );

    watch(status, syncControlStatus);
    onMounted(() => {
      host.addEventListener('antdwc-update-value', handleValue);
      host.addEventListener('antdwc-update-checked', handleValue);
      host.addEventListener('antdwc-blur', handleBlur);
      void hydrateFromControl();
    });
    onBeforeUnmount(() => {
      host.removeEventListener('antdwc-update-value', handleValue);
      host.removeEventListener('antdwc-update-checked', handleValue);
      host.removeEventListener('antdwc-blur', handleBlur);
      unregister?.();
      unregister = undefined;
    });

    return () => {
      const slotArgs: Record<string, () => any> = {};
      if (slots.default) slotArgs.default = slots.default;
      if (slots.extra) slotArgs.extra = slots.extra;
      if (slots.tooltip) slotArgs.tooltip = slots.tooltip;
      if (slots.label) slotArgs.label = slots.label;
      if (slots.help) slotArgs.help = slots.help;

      return h(
        FormItem as any,
        {
          label: props.label || undefined,
          name: props.name,
          required: props.required,
          validateStatus: feedbackStatus.value || undefined,
          help: help.value || undefined,
          layout: layout.value,
          labelCol: labelCol.value,
          wrapperCol: wrapperCol.value,
          colon: colon.value,
          hasFeedback: props.hasFeedback,
        },
        Object.keys(slotArgs).length ? slotArgs : undefined,
      );
    };
  },
});

/** Controller holder and optional layout shell; it never owns field state. */
export const AntdwcForm: AntdwcElement<typeof FormBridge> = element('antdwc-form', FormBridge, {hostProp: 'antdwcHost'});

/** Self-contained field. Works with or without an explicit controller. */
export const AntdwcFormItem: AntdwcElement<typeof FormItemBridge> = element('antdwc-form-item', FormItemBridge, {
  hostProp: 'antdwcHost',
  slots: ['extra', 'tooltip', 'label', 'help'],
});
