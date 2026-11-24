import AutoComplete from 'antdv-next/dist/auto-complete/index';
import Input, {InputSearch, TextArea} from 'antdv-next/dist/input/index';
import Cascader, {CascaderPanel} from 'antdv-next/dist/cascader/index';
import ColorPicker from 'antdv-next/dist/color-picker/index';
import Mentions from 'antdv-next/dist/mentions/index';
import {h, markRaw, shallowRef, type VNode, type VueElementConstructor} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {SlotContent, SlotRegistry, type ChildrenModel, type Content} from '../core/content';
import {
  mergeRootStyle,
  namedSlotNodes,
  readDescriptorAppearance,
  readDescriptorProps,
} from '../core/descriptor';
import {element, type AntdwcElement} from './_define';

const INPUT_PROP_NAMES = [
  'value',
  'defaultValue',
  'placeholder',
  'disabled',
  'variant',
  'size',
  'status',
  'allowClear',
  'maxlength',
  'maxLength',
  'bordered',
  'readonly',
  'readOnly',
  'type',
  'enterButton',
  'htmlType',
  'loading',
  'onSearch',
  'onPressEnter',
  'classes',
  'styles',
  'autoSize',
  'rows',
  'showCount',
  'count',
] as const;

const INPUT_TAGS: Record<string, any> = {
  'antdwc-input': Input,
  'antdwc-input-search': InputSearch,
  'antdwc-textarea': TextArea,
};

const INPUT_SLOT_NAMES = ['prefix', 'suffix', 'addonBefore', 'addonAfter', 'clearIcon'];

/** A custom input rendered as the real Input component AutoComplete can drive. */
export class AutoCompleteInputModel {
  props: Record<string, unknown>;
  readonly slots: Map<string, Content>;
  private key: string;
  private readonly node: Element | null;
  private readonly component: any;

  constructor(
    component: any,
    props: Record<string, unknown> = {},
    slots: Map<string, Content> = new Map(),
    key?: string,
    node?: Element | null,
  ) {
    this.component = component;
    this.props = props;
    this.slots = slots;
    this.key = key ?? '';
    this.node = node ?? null;
    markRaw(this);
  }

  static fromNode(node: Element, registry: SlotRegistry): AutoCompleteInputModel | null {
    const component = INPUT_TAGS[node.tagName.toLowerCase()];
    if (!component) return null;
    const slots = new Map<string, Content>();
    for (const name of INPUT_SLOT_NAMES) {
      const nodes = namedSlotNodes(node, name);
      if (nodes.length) slots.set(name, new SlotContent(nodes));
    }
    return new AutoCompleteInputModel(
      component,
      readInputProps(node),
      slots,
      registry.keyFor(node, 'antdwc-auto-complete-input'),
      node,
    );
  }

  refresh(): void {
    if (!this.node) return;
    const next = readInputProps(this.node);
    for (const name of Object.keys(this.props)) Reflect.deleteProperty(this.props, name);
    Object.assign(this.props, next);
  }

  prepare(registry: SlotRegistry): void {
    for (const content of this.slots.values()) content.prepare?.(registry);
    this.key ||= registry.keyFor(this, 'antdwc-auto-complete-input');
  }

  render(): VNode {
    const slots: Record<string, () => VNode> = {};
    for (const [name, content] of this.slots) slots[name] = () => content.render();
    return h(this.component, {...this.props, key: this.key}, slots);
  }

  dispose(): void {
    for (const content of this.slots.values()) content.dispose();
  }
}

function readInputProps(node: Element): Record<string, unknown> {
  const style = mergeRootStyle(node, 'styles');
  return {
    ...readDescriptorProps(node, INPUT_PROP_NAMES),
    ...readDescriptorAppearance(node),
    ...(style ? {style} : {}),
  };
}

export interface AntdwcAutoCompleteElement extends HTMLElement {
  input?: AutoCompleteInputModel;
}

/**
 * AutoComplete needs a real Vue input component as its `getInputElement`
 * result; a nested custom element cannot receive the injected value/input
 * handlers across its own shadow. This adapter renders the upstream Input
 * component and projects only the descriptor's named slots.
 */
export class AutoCompleteChildren implements ChildrenModel {
  private readonly version = shallowRef(0);
  private readonly registry: SlotRegistry;
  private derived: AutoCompleteInputModel | null = null;
  private derivedNode: Element | null = null;
  private readonly observer: MutationObserver;

  constructor(private readonly host: AntdwcAutoCompleteElement) {
    this.registry = new SlotRegistry(host);
    this.observer = new MutationObserver(records => {
      if (records.some(record => host.contains(record.target))) this.version.value += 1;
    });
    this.observer.observe(host, {childList: true, subtree: true});
  }

  render(): VNode[] {
    void this.version.value;
    const explicit = this.host.input;
    if (explicit) {
      this.derived?.dispose();
      this.derived = null;
      this.derivedNode = null;
      return [this.renderInput(explicit)];
    }
    this.derived = this.derive();
    return this.derived ? [this.renderInput(this.derived)] : [];
  }

  dispose(): void {
    this.observer.disconnect();
    this.derived?.dispose();
    this.derived = null;
    this.derivedNode = null;
  }

  private renderInput(model: AutoCompleteInputModel): VNode {
    model.prepare(this.registry);
    model.refresh();
    return model.render();
  }

  private derive(): AutoCompleteInputModel | null {
    for (const node of Array.from(this.host.childNodes)) {
      if (node.nodeType !== Node.ELEMENT_NODE) continue;
      const descriptor = node as Element;
      if (descriptor.hasAttribute('slot')) continue;
      if (!INPUT_TAGS[descriptor.tagName.toLowerCase()]) continue;
      if (this.derived && this.derivedNode === descriptor) return this.derived;
      this.derived?.dispose();
      this.derived = AutoCompleteInputModel.fromNode(descriptor, this.registry);
      this.derivedNode = descriptor;
      return this.derived;
    }
    this.derived?.dispose();
    this.derived = null;
    this.derivedNode = null;
    return null;
  }
}

type AutoCompleteElementProps = AntdwcComponentProps<typeof AutoComplete> & {
  input?: AutoCompleteInputModel;
};

export const AntdwcAutoComplete: VueElementConstructor<AutoCompleteElementProps> = element(
  'antdwc-auto-complete',
  AutoComplete,
  {
    slots: ['suffix', 'suffixIcon', 'prefix', 'tagRender'],
    localProps: {input: Object},
    childrenModel: host => new AutoCompleteChildren(host as AntdwcAutoCompleteElement),
  },
) as unknown as VueElementConstructor<AutoCompleteElementProps>;

/**
 * `prefix` already exists as a read-only accessor on `Element`, so the host
 * cannot carry the upstream VNode prop under that name. `prefixContent` is the
 * element-side alias and is derived into the wrapped `prefix` prop.
 */
type CascaderElementProps = Omit<AntdwcComponentProps<typeof Cascader>, 'prefix'> & {
  prefixContent?: VNode | string | number;
};

/** All four render their panel through a portal, handled by the shadow popup container. */
export const AntdwcCascader: VueElementConstructor<CascaderElementProps> = element('antdwc-cascader', Cascader, {
  slots: ['default', 'suffix', 'suffixIcon', 'notFoundContent', 'popupRender', 'displayRender', 'optionRender', 'expandIcon', 'loadingIcon'],
  localProps: {prefixContent: null},
  excludeProps: ['prefix'],
  defaultSlotAsVNode: true,
  deriveProps: host => ({prefix: (host as unknown as CascaderElementProps).prefixContent}),
}) as unknown as VueElementConstructor<CascaderElementProps>;

/** Inline panel variant; same option / value fields as `antdwc-cascader`. */
export const AntdwcCascaderPanel: AntdwcElement<typeof CascaderPanel> = element(
  'antdwc-cascader-panel',
  CascaderPanel,
);

export const AntdwcMentions: VueElementConstructor<
  AntdwcComponentProps<typeof Mentions> & {prefixChars?: string | string[]}
> = element('antdwc-mentions', Mentions, {
  slots: ['suffix', 'labelRender', 'popupRender'],
  localProps: {prefixChars: [String, Array]},
  deriveProps: host => {
    const chars = (host as unknown as {prefixChars?: string | string[]}).prefixChars
    const attr = host.getAttribute('prefix')
    return {
      prefix: chars ?? (attr ? attr.split(',').map(char => char.trim()) : undefined),
    }
  },
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof Mentions> & {prefixChars?: string | string[]}
>;

export const AntdwcColorPicker: AntdwcElement<typeof ColorPicker> = element('antdwc-color-picker', ColorPicker);
