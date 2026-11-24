import type {Component, PropType, VNode, VueElementConstructor} from 'vue';
import {defineComponent, defineCustomElement, h, mergeProps, onBeforeUnmount, useHost} from 'vue';

import {StyleProvider, createCache} from '@antdv-next/cssinjs';
import {ConfigProvider} from 'antdv-next';
import antdCss from 'antdv-next/dist/antd.css?raw';
import resetCss from 'antdv-next/dist/reset.css?raw';
import {getAntdwcConfig} from './config';
import type {ChildrenModel} from './content';

/** The prefix every forwarded antd event carries on the DOM. */
export const EVENT_PREFIX = 'antdwc-';

/**
 * Props the wrapper never copies onto the inner component's root element.
 * `id` would duplicate the host's id, `slot` belongs to the *outer* slot
 * assignment (the host may itself be slotted into another element), and Vue
 * manages `data-v-*` attributes itself.
 */
const NON_FORWARDED_ATTRS = new Set(['id', 'slot']);
const NON_FORWARDED_ATTR_PREFIXES = ['data-v-'];

export interface AntdwcElementOptions {
  /** Registered tag name, e.g. `antdwc-button`. */
  tag: string;
  /** Element class name; defaults to PascalCase of the tag. */
  name?: string;
  /**
   * Slot names the wrapped component reads. `default` is always included.
   * Only slots that actually have children in the light DOM are exposed to
   * the component, so "slot present" checks (icon-only buttons, suffixes,
   * etc.) keep their original meaning.
   */
  slots?: string[];
  /**
   * Extra props to declare beyond the component's own runtime props. Needed
   * when antd reads something through attrs or a prop that the build-time
   * type resolver could not express.
   */
  extraProps?: Record<string, PropType<unknown> | null>;
  /** Emit names that are NOT forwarded. */
  excludeEvents?: string[];
  /** Emit names to forward in addition to the component's declared emits. */
  includeEvents?: string[];
  /**
   * Wrap the default-slot outlet in a real `<span>`. Components such as
   * Tooltip pick their trigger child from the default slot and attach refs and
   * pointer handlers to it; a bare `<slot>` vnode is not a usable trigger.
   */
  wrapDefaultSlot?: boolean;
  /**
   * Legacy adapter for multi-child containers: render light-DOM children as
   * Vue vnodes by copying tag, attributes and text. Carousel / AvatarGroup /
   * FloatButtonGroup / Collapse / AutoComplete still use it because their
   * children are index-addressed or get rewritten internally. New containers
   * should use `childrenModel` instead: it keeps node identity and never copies
   * the subtree.
   */
  cloneDefaultChildren?: boolean;
  /**
   * With `cloneDefaultChildren`, leave out light-DOM children that carry a
   * `slot` attribute. AutoComplete needs this because named slots such as
   * `prefix` and its single custom input share the same light DOM; cloning a
   * slotted child would turn a prefix label into the custom input.
   */
  cloneDefaultChildrenSkipSlots?: boolean;
  /**
   * With `cloneDefaultChildren`, wrap each cloned child in this component.
   * Older multi-child wrappers used this to turn light-DOM children into child
   * component vnodes; `childrenModel` no longer needs it.
   */
  cloneChildComponent?: Component;
  /**
   * Per-tag override for `cloneChildComponent`. A group may hold more than one
   * child component type (FloatButton plus FloatButton.BackTop); the tag name
   * selects the Vue component used for that child.
   */
  cloneChildComponents?: Record<string, Component>;
  /**
   * Props copied from each light-DOM child when `cloneDefaultChildren` is on.
   * Attributes already survive cloning; programmatic props such as an antd
   * component's `styles` object do not, because cloneNode only reads attrs.
   * List only props the child owns — events and component semantics are still
   * not cloned.
   */
  cloneProps?: string[];
  /**
   * Whether a component's `getContainer` prop means "portal target". It does for
   * Modal / Drawer, but Anchor's `getContainer` is the scroll container it
   * tracks. Leave that one to the caller instead of rewriting it to the shadow
   * popup host.
   */
  autoContainer?: boolean;
  /** Exposed methods of the wrapped component to mirror on the element. */
  expose?: string[];
  /** Override the event prefix; `false` keeps the original event names. */
  eventPrefix?: string | false;
  /**
   * Props computed from the host DOM on every render, after declared props.
   * Needed when antd reads structural information that slots cannot carry:
   * `Layout` decides its row direction from whether a `Sider` vnode is
   * present, while through a custom element it is only an `antdwc-layout-sider`
   * child in the host's light DOM.
   */
  deriveProps?: (host: HTMLElement) => Record<string, unknown>;
  /**
   * Element-only props that are declared on the host but never forwarded to the
   * wrapped component. They are the object-model fields of the adapter (for
   * example Splitter's `panels`), not upstream Vue props.
   */
  localProps?: Record<string, PropType<unknown> | null>;
  /**
   * Adapter that builds the wrapped component's default children from the host
   * object model. Replaces `cloneDefaultChildren` for multi-child containers:
   * the adapter can read real objects, keep node identity, and choose slot vs
   * container attachment per content object.
   */
  childrenModel?: (host: HTMLElement) => ChildrenModel;
  /**
   * Internal prop that receives the custom element host itself. It is passed to
   * the wrapped component but is never declared on the element: used by
   * multi-part elements whose inner bridge component needs the host to expose
   * methods or hold shared state without relying on `useHost` in a child
   * component.
   */
  hostProp?: string;
}

function pascalCase(tag: string): string {
  return tag
    .split('-')
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function normalizeProps(comp: Component): Record<string, unknown> {
  const props = (comp as any).props;
  if (!props) return {};
  if (Array.isArray(props)) return Object.fromEntries(props.map(name => [name, null]));
  return {...props};
}

/**
 * Props whose names already exist on an HTMLElement prototype cannot become
 * element accessors: Vue warns and the accessor shadows the native member
 * (an element's `id` stops being its id, Table's `scroll` stops being a method,
 * Tree's `scrollWidth` stops being the measured width). They are dropped from
 * the declared table; because every light-DOM attribute still lands in the
 * element's prop bag (and is merged into the inner vnode), `title="…"` and
 * friends keep reaching the antd component.
 *
 * `prefix` is the deliberate exception: antd uses it as a real prop
 * (Input/Select/Statistic), and assigning it on a host without a declared
 * accessor would hit the getter-only native property and throw. Declaring the
 * prop gives the element its own getter/setter and the value is reflected back
 * to an attribute, which is how it reaches antd. `offsetTop` / `offsetBottom`
 * are the same case for Affix: the native read-only layout values would
 * otherwise shadow the component props.
 */
const DECLARABLE_NATIVE_PROPS = new Set(['prefix', 'offsetTop', 'offsetBottom']);

const RESERVED_PROP_NAMES: Set<string> = (() => {
  const names = new Set(['class', 'style']);
  if (typeof HTMLElement === 'undefined') return names;
  for (const proto of [HTMLElement.prototype, Element.prototype, Node.prototype, EventTarget.prototype]) {
    for (const name of Object.getOwnPropertyNames(proto)) {
      if (DECLARABLE_NATIVE_PROPS.has(name)) continue;
      names.add(name);
    }
  }
  return names;
})();

/**
 * Names that must never become element props even though a component declares
 * them. `children` is the native content channel: declaring it makes Vue warn
 * about overwriting the element's own `children` accessor and can replace the
 * child nodes with a prop value.
 */
const NON_DECLARABLE_PROP_NAMES = new Set(['children']);

/** ARIA reflection props (`ariaLabel`, `ariaLive`…) are native, never element props. */
function isAriaProp(name: string): boolean {
  return /^aria[A-Z]/.test(name) || name.startsWith('aria-');
}

function declarableProps(
  comp: Component,
  extra: Record<string, unknown>,
  internal: Set<string>,
): Record<string, unknown> {
  const merged = {...normalizeProps(comp), ...extra};
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(merged)) {
    if (internal.has(key)) continue;
    if (RESERVED_PROP_NAMES.has(key) || NON_DECLARABLE_PROP_NAMES.has(key) || isAriaProp(key)) continue;
    out[key] = value;
  }
  return out;
}

function declaresNumber(type: unknown): boolean {
  return type === Number || (Array.isArray(type) && type.includes(Number));
}

/**
 * Attributes are always strings, and Vue only auto-converts them when the
 * runtime prop type is exactly `Number`. antd props such as Row's `gutter`
 * accept `Number | Object | Array`, so Vue leaves `"12"` a string and antd
 * fails its own type check. Widen the *wrapper's* accepted types with String so
 * the element does not warn, and coerce numeric strings in setup before the
 * value reaches antd.
 */
function relaxPropTypes(props: Record<string, any>): Record<string, any> {
  const out: Record<string, any> = {};
  for (const [key, opt] of Object.entries(props)) {
    const relaxed = opt && typeof opt === 'object' && !Array.isArray(opt) && ('required' in opt)
      ? {...opt, required: false}
      : opt;
    if (relaxed && typeof relaxed === 'object' && !Array.isArray(relaxed) && declaresNumber(relaxed.type)) {
      const type = relaxed.type;
      const widened = Array.isArray(type) ? [...type, String] : [type, String];
      out[key] = {...relaxed, type: widened};
    } else if (declaresNumber(relaxed)) {
      out[key] = [relaxed, String];
    } else {
      out[key] = relaxed;
    }
  }
  return out;
}

function coerceNumbers(raw: Record<string, unknown>, props: Record<string, any>): Record<string, unknown> {
  const out: Record<string, unknown> = {...raw};
  for (const [key, value] of Object.entries(raw)) {
    const type = props[key]?.type ?? props[key];
    if (typeof value === 'string' && declaresNumber(type) && /^-?\d+(\.\d+)?$/.test(value.trim())) {
      out[key] = Number(value);
    }
  }
  return out;
}

function normalizeEmits(comp: Component): string[] {
  const emits = (comp as any).emits;
  if (!emits) return [];
  return Array.isArray(emits) ? [...emits] : Object.keys(emits);
}

function toHandlerKey(event: string): string {
  return `on${event.charAt(0).toUpperCase()}${event.slice(1)}`;
}

function filterAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (NON_FORWARDED_ATTRS.has(key)) continue;
    if (NON_FORWARDED_ATTR_PREFIXES.some(prefix => key.startsWith(prefix))) continue;
    out[key] = value;
  }
  return out;
}

/**
 * Reset styles are shared by every shadow root and installed once with
 * `adoptedStyleSheets`. The component styles themselves are injected into each
 * shadow root by `StyleProvider container=shadowRoot` (antd's official Shadow
 * DOM support); adopting the reset avoids one `<style>` clone per element.
 */
let resetSheet: CSSStyleSheet | null | undefined;
let antdSheet: CSSStyleSheet | null | undefined;

function getResetSheet(): CSSStyleSheet | null {
  if (resetSheet !== undefined) return resetSheet;
  resetSheet = null;
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(resetCss);
    resetSheet = sheet;
  } catch {
    // Constructable stylesheets are unavailable (SSR / very old browsers).
  }
  return resetSheet;
}

/**
 * `zeroRuntime` compiles every component style into one static sheet, so the
 * same 900KB+ stylesheet can be adopted by every shadow root instead of letting
 * cssinjs re-inject component styles per root. This also fixes nested elements:
 * cssinjs registers a component's styles once per cache, so a child element
 * living in its own shadow root (LayoutHeader, Tabs item…) would otherwise get
 * markup but no CSS.
 */
function getAntdSheet(): CSSStyleSheet | null {
  if (antdSheet !== undefined) return antdSheet;
  antdSheet = null;
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(antdCss);
    antdSheet = sheet;
  } catch {
    // Constructable stylesheets are unavailable.
  }
  return antdSheet;
}

function adoptSheet(shadow: ShadowRoot, sheet: CSSStyleSheet): void {
  const current = shadow.adoptedStyleSheets;
  if (!Array.isArray(current)) return;
  if (!current.includes(sheet)) {
    shadow.adoptedStyleSheets = [...current, sheet];
  }
}

function adoptReset(shadow: ShadowRoot): void {
  const sheet = getResetSheet();
  if (sheet) adoptSheet(shadow, sheet);
  const staticSheet = getAntdSheet();
  if (staticSheet) adoptSheet(shadow, staticSheet);
}

/**
 * antd registers its design tokens as a single global `<style>` and injects it
 * into whichever container renders first. With one shadow root per element
 * that leaves every later root without `--ant-*` variables, so borders,
 * backgrounds and radii silently disappear. Token styles are therefore lifted
 * into one shared constructed stylesheet and adopted by every shadow root;
 * component styles still come from each element's own `StyleProvider`.
 */
const tokenStyles = new Map<string, string>();
let tokenSheet: CSSStyleSheet | null = null;
const shadowRoots = new Set<ShadowRoot>();
const shadowObservers = new WeakMap<ShadowRoot, MutationObserver>();

function refreshTokenSheet(): void {
  if (tokenStyles.size === 0) return;
  if (typeof CSSStyleSheet === 'undefined') return;
  try {
    const css = Array.from(tokenStyles.values()).join('\n');
    if (!tokenSheet) tokenSheet = new CSSStyleSheet();
    tokenSheet.replaceSync(css);
    for (const root of shadowRoots) adoptSheet(root, tokenSheet);
  } catch {
    // Constructable stylesheets are unavailable; component styles still inject
    // per root, only the shared token layer is skipped.
  }
}

function collectTokenStyles(root: ShadowRoot): void {
  let changed = false;
  for (const style of Array.from(root.querySelectorAll('style[data-token-hash]'))) {
    const hash = `${style.getAttribute('data-token-hash') ?? ''}:${style.getAttribute('data-css-hash') ?? ''}`;
    const css = style.textContent ?? '';
    if (tokenStyles.get(hash) !== css) {
      tokenStyles.set(hash, css);
      changed = true;
    }
  }
  if (changed || (tokenSheet && !Array.isArray(root.adoptedStyleSheets))) refreshTokenSheet();
  if (tokenSheet) adoptSheet(root, tokenSheet);
}

function watchShadowRoot(root: ShadowRoot): void {
  if (shadowRoots.has(root)) return;
  shadowRoots.add(root);
  collectTokenStyles(root);
  if (typeof MutationObserver === 'undefined') return;
  const observer = new MutationObserver(records => {
    const tokenChanged = records.some(record => {
      if (record.type === 'characterData') {
        return (record.target.parentElement as Element | null)?.matches('style[data-token-hash]') ?? false;
      }
      if (typeof Element !== 'undefined' && record.target instanceof Element && record.target.matches('style[data-token-hash]')) {
        return true;
      }
      return Array.from(record.addedNodes).some(
        node =>
          node.nodeType === 1 &&
          ((node as Element).matches('style[data-token-hash]') ||
            (node as Element).querySelector('style[data-token-hash]') !== null),
      );
    });
    if (tokenChanged) collectTokenStyles(root);
  });
  observer.observe(root, {childList: true, subtree: true, characterData: true});
  shadowObservers.set(root, observer);
}

function slotContent(host: HTMLElement): Map<string, boolean> {
  const slots = new Map<string, boolean>();
  for (const node of Array.from(host.childNodes)) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.textContent?.trim()) slots.set('default', true);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const name = (node as Element).getAttribute('slot') || 'default';
      slots.set(name, true);
    }
  }
  return slots;
}

/**
 * CSS in an HTML attribute is a string; Vue props want `style` as an object
 * here because upstream code spreads `node.props.style` when building items.
 */
function parseStyleAttr(text: string): Record<string, string> {
  const style: Record<string, string> = {};
  for (const declaration of text.split(';')) {
    const colon = declaration.indexOf(':');
    if (colon < 1) continue;
    const name = declaration.slice(0, colon).trim();
    const value = declaration.slice(colon + 1).trim();
    if (name && value) style[name] = value;
  }
  return style;
}

/**
 * Turn a light-DOM child node into a Vue vnode. Only presentational structure
 * is copied: tag, attributes and text. Used by `cloneDefaultChildren`.
 */
function cloneNode(
  node: ChildNode,
  wrapper?: Component,
  cloneProps?: string[],
  components?: Record<string, Component>,
): VNode | string | null {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent?.trim() ? node.textContent : null;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const el = node as Element;
  const props: Record<string, unknown> = {};
  for (const attr of Array.from(el.attributes)) {
    props[attr.name] = attr.name === 'style' ? parseStyleAttr(attr.value) : attr.value;
  }
  for (const name of cloneProps ?? []) {
    const value = (el as unknown as Record<string, unknown>)[name];
    if (value !== undefined) props[name] = value;
  }
  const children = Array.from(el.childNodes)
    .map(child => cloneNode(child, undefined, cloneProps, components))
    .filter((child): child is VNode | string => child !== null);
  const component = components?.[el.tagName.toLowerCase()] ?? wrapper;
  if (component) {
    return h(component, props, {default: () => children});
  }
  return h(el.tagName.toLowerCase(), props, children);
}

function dispatch(host: HTMLElement, name: string, args: unknown[]): void {
  const detail = args.length <= 1 ? args[0] : args;
  host.dispatchEvent(new CustomEvent(name, {detail, bubbles: true, composed: true}));
}

/**
 * DOM event names cannot carry `:` cleanly (`@antdwc-update:value` collides with
 * Vue's v-on argument syntax), so emit names are normalized: `update:value`
 * becomes `antdwc-update-value`.
 */
function toEventName(prefix: string | false, name: string): string {
  return prefix === false ? name : `${prefix}${name.replaceAll(':', '-')}`;
}

/** Props a Vue component exposes on its public instance; used for element typing. */
type ComponentInstanceProps<C> = C extends abstract new (...args: never[]) => infer Instance
  ? Instance extends {$props: infer Props}
    ? Props
    : never
  : C extends (props: infer Props, ...args: never[]) => unknown
    ? Props
    : never

/**
 * `VueElementConstructor<P>` intersects `VueElement` with `P`. Any prop that
 * shares a name with an `HTMLElement` member (for example `autocorrect` or
 * `ariaRequired`) would otherwise narrow that intersection to `never`, so the
 * native members win and only component-only props remain on the element.
 */
export type AntdwcComponentProps<C> = [ComponentInstanceProps<C>] extends [never]
  ? Record<never, never>
  : Omit<ComponentInstanceProps<C>, keyof HTMLElement>;

/**
 * Turn an antdv-next Vue component into a shadow-DOM custom element.
 *
 * Shadow DOM is mandatory: a single shadow root on the outside would make any
 * light-DOM-based tooling around the subtree useless, so each element owns its
 * own root. Component styles are redirected into that root with antd's
 * official `StyleProvider container=shadowRoot`, the shared reset stylesheet is
 * adopted with `adoptedStyleSheets`, and popups mount into a container inside
 * the same shadow root so their styles apply. Slots are native `<slot>` outlets
 * and only exist when the host really has matching light-DOM content.
 */
export function defineAntdwcElement<C extends Component>(
  component: C,
  options: AntdwcElementOptions,
): VueElementConstructor<AntdwcComponentProps<C>> {
  const slotNames = Array.from(new Set(['default', ...(options.slots ?? [])]));
  const localProps = options.localProps ?? {};
  const localPropNames = new Set(Object.keys(localProps));
  const declared = declarableProps(
    component,
    {...(options.extraProps ?? {}), ...localProps},
    new Set(options.hostProp ? [options.hostProp] : []),
  );
  const props = relaxPropTypes(declared);
  const supportsPopupContainer = 'getPopupContainer' in declared;
  const supportsContainer = 'getContainer' in declared && options.autoContainer !== false

  const excluded = new Set(options.excludeEvents ?? []);
  const events = Array.from(
    new Set([...normalizeEmits(component), ...(options.includeEvents ?? [])]),
  ).filter(name => !excluded.has(name));

  const prefix = options.eventPrefix === undefined ? EVENT_PREFIX : options.eventPrefix;

  const setupInner = (rawProps: Record<string, any>, attrs: Record<string, unknown>) => {
      const host = useHost() as any;
      let inner: any = null;
      let popupHost: HTMLElement | null = null;
      const childModel = options.childrenModel?.(host) ?? null;
      if (childModel) onBeforeUnmount(() => childModel.dispose());
      // cssinjs caches styles per provider. With one shared cache, only the
      // first shadow root would receive the token `<style>` (later roots reuse
      // the cached components without a token layer, leaving `var(--ant-*)`
      // unresolved). A cache per element keeps every root self-contained.
      const cache = createCache();

      if (host.shadowRoot) {
        adoptReset(host.shadowRoot);
        watchShadowRoot(host.shadowRoot);
      }

      if (options.expose?.length) {
        for (const method of options.expose) {
          // Vue's `defineExpose` has no runtime effect outside `<script setup>`;
          // a custom element can only surface imperative methods on the host.
          Object.defineProperty(host, method, {
            configurable: true,
            value: (...args: unknown[]) => inner?.[method]?.(...args),
          });
        }
      }

      const popupContainer = () => {
        const shadow = host.shadowRoot;
        if (!shadow) return document.body;
        if (!popupHost || !popupHost.isConnected) {
          popupHost = document.createElement('div');
          popupHost.setAttribute('data-antdwc-popup', '');
          shadow.append(popupHost);
        }
        return popupHost;
      };

      return () => {
        // Native slots are assigned from the host's light DOM. Only declare an
        // outlet for a slot that actually has content, so "slot present" checks
        // (icon-only buttons, Input prefix/suffix) keep their meaning.
        const available = slotContent(host);
        const slotArgs: Record<string, () => any> = {};
        for (const name of slotNames) {
          if (name === 'default' && childModel) {
            slotArgs[name] = () => childModel.render();
            continue;
          }
          if (!available.get(name)) continue;
          if (name === 'default' && options.cloneDefaultChildren) {
            slotArgs[name] = () =>
              Array.from(host.childNodes as ChildNode[])
                .filter(node =>
                  !options.cloneDefaultChildrenSkipSlots
                  || !(node.nodeType === Node.ELEMENT_NODE && (node as Element).hasAttribute('slot')),
                )
                .map(node => cloneNode(node, options.cloneChildComponent, options.cloneProps, options.cloneChildComponents))
                .filter((child): child is VNode | string => child !== null);
            continue;
          }
          const outlet = h('slot', name === 'default' ? null : {name}) as VNode;
          slotArgs[name] =
            name === 'default' && options.wrapDefaultSlot
              ? () => h('span', {class: 'antdwc-slot-trigger'}, [outlet]) as VNode
              : () => outlet;
        }

        const forwarded: Record<string, (...args: unknown[]) => void> = {};
        for (const event of events) {
          forwarded[toHandlerKey(event)] = (...args: unknown[]) =>
            dispatch(host, toEventName(prefix, event), args);
        }

        const forwardedProps: Record<string, unknown> = {...rawProps};
        for (const name of localPropNames) delete forwardedProps[name];

        const merged = mergeProps(
          coerceNumbers(forwardedProps, declared),
          options.deriveProps?.(host) ?? {},
          filterAttrs(attrs as Record<string, unknown>),
          forwarded,
        );

        if (options.hostProp) (merged as any)[options.hostProp] = host;

        // antd's own popup container defaults to `document.body`, outside the
        // shadow root and therefore outside its styles. Keep popups inside.
        if (
          supportsPopupContainer &&
          (merged as any).getPopupContainer === undefined &&
          (merged as any).getPopupContainer !== null
        ) {
          (merged as any).getPopupContainer = popupContainer;
        }

        // Modal/Drawer portal their dialog root through `getContainer`. Keep it
        // in the shadow root as well; `false` is a meaningful "render inline"
        // value, so only fill in an absent prop.
        if (supportsContainer && (merged as any).getContainer === undefined) {
          (merged as any).getContainer = popupContainer;
        }

        if (options.expose?.length) {
          (merged as any).ref = (instance: any) => {
            inner = instance;
          };
        }

        const tree = h(component as any, merged, Object.keys(slotArgs).length ? slotArgs : undefined);
        const config = getAntdwcConfig();
        const themed = h(
          ConfigProvider as any,
          {
            prefixCls: config.prefixCls,
            iconPrefixCls: config.iconPrefixCls,
            locale: config.locale,
            theme: {zeroRuntime: true, ...(config.theme ?? {})},
          },
          {default: () => tree},
        );
        return h(StyleProvider as any, {container: host.shadowRoot ?? undefined, cache}, {default: () => themed});
      };
  };

  const Wrapper = defineComponent({
    name: options.name ?? pascalCase(options.tag),
    inheritAttrs: false,
    props: props as any,
    setup(rawProps, {attrs}) {
      return setupInner(rawProps, attrs);
    },
  });

  const ctor = defineCustomElement(Wrapper as any, {shadowRoot: true});
  // Vue infers the element's prop bag from the wrapper's typed options; the
  // table is built at runtime, so the public shape carries the source props.
  return ctor as unknown as VueElementConstructor<AntdwcComponentProps<C>>;
}
