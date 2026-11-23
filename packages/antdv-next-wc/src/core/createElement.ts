import type {Component, PropType, VNode, VueElementConstructor} from 'vue';
import {defineComponent, defineCustomElement, h, mergeProps, useHost} from 'vue';

/** The prefix every forwarded antd event carries on the DOM. */
export const EVENT_PREFIX = 'antwc-';

/**
 * Props the wrapper never copies onto the inner component's root element.
 * `id` would duplicate the host's id, `slot` belongs to the *outer* slot
 * assignment (the host may itself be slotted into another element), and Vue
 * manages `data-v-*` attributes itself.
 */
const NON_FORWARDED_ATTRS = new Set(['id', 'slot']);
const NON_FORWARDED_ATTR_PREFIXES = ['data-v-'];

export interface AntwcElementOptions {
  /** Registered tag name, e.g. `antwc-button`. */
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
  /** Exposed methods of the wrapped component to mirror on the element. */
  expose?: string[];
  /** Override the event prefix; `false` keeps the original event names. */
  eventPrefix?: string | false;
  /**
   * Props computed from the host on every render, after declared props.
   * Needed when antd reads structural information that light-DOM slots cannot
   * carry: `Layout` decides its row direction from whether a `Sider` vnode is
   * present, which a native `<slot>` child is not. `slots` is the parsed
   * light-DOM content (`host._slots`).
   */
  deriveProps?: (host: HTMLElement, slots: Record<string, Node[]>) => Record<string, unknown>;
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
 * Props whose names already exist on the HTMLElement prototype **with a setter**
 * (`id`, `title`, `tabIndex`, `slot`…) cannot become element accessors: Vue
 * warns and the accessor shadows the native property (an element's `id` stops
 * being its id). They are dropped from the declared table; because every
 * light-DOM attribute still lands in the element's prop bag (and is merged into
 * the inner vnode), `title="…"` and friends keep reaching the antd component.
 *
 * Read-only natives such as `Node.prefix` are deliberately *not* filtered: antd
 * uses `prefix` as a real prop (Input/Select/Statistic), and assigning it on a
 * host without a declared accessor would hit the getter-only native property
 * and throw. Declaring the prop gives the element its own getter/setter and the
 * value is reflected back to an attribute, which is how it reaches antd.
 */
const RESERVED_PROP_NAMES: Set<string> = (() => {
  const names = new Set(['class', 'style']);
  if (typeof HTMLElement === 'undefined') return names;
  for (const proto of [HTMLElement.prototype, Element.prototype, Node.prototype, EventTarget.prototype]) {
    for (const name of Object.getOwnPropertyNames(proto)) {
      const descriptor = Object.getOwnPropertyDescriptor(proto, name);
      if (descriptor && typeof descriptor.set === 'function') names.add(name);
    }
  }
  return names;
})();

function declarableProps(comp: Component, extra: Record<string, unknown>): Record<string, unknown> {
  const merged = {...normalizeProps(comp), ...extra};
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(merged)) {
    if (RESERVED_PROP_NAMES.has(key)) continue;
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
    if (opt && typeof opt === 'object' && !Array.isArray(opt) && declaresNumber(opt.type)) {
      const type = opt.type;
      const widened = Array.isArray(type) ? [...type, String] : [type, String];
      out[key] = {...opt, type: widened};
    } else if (declaresNumber(opt)) {
      out[key] = [opt, String];
    } else {
      out[key] = opt;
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
 * Vue's non-shadow custom elements collect their light-DOM children into
 * `_slots` and re-insert them into any `<slot>` outlet found under the host.
 * That lookup is unscoped: on a re-render it can also see the *unfilled*
 * outlets of nested custom elements and pull a parent's children into a child
 * element. This wrapper scopes outlets to slots that do not live inside another
 * custom element.
 */
function scopeSlotOutlets(ctor: CustomElementConstructor): void {
  const proto = ctor.prototype as any;
  const original = proto._getSlots;
  if (typeof original !== 'function') return;
  proto._getSlots = function _getSlots(this: HTMLElement) {
    const outlets: Element[] = original.call(this);
    return outlets.filter((outlet) => {
      let parent = outlet.parentNode;
      while (parent && parent !== this) {
        if ((parent as any)._isVueCE) return false;
        parent = parent.parentNode;
      }
      return true;
    });
  };
}

function dispatch(host: HTMLElement, name: string, args: unknown[]): void {
  const detail = args.length <= 1 ? args[0] : args;
  host.dispatchEvent(new CustomEvent(name, {detail, bubbles: true, composed: true}));
}

/**
 * DOM event names cannot carry `:` cleanly (`@antwc-update:value` collides with
 * Vue's v-on argument syntax), so emit names are normalized: `update:value`
 * becomes `antwc-update-value`.
 */
function toEventName(prefix: string | false, name: string): string {
  return prefix === false ? name : `${prefix}${name.replaceAll(':', '-')}`;
}

/**
 * Turn an antdv-next Vue component into a light-DOM custom element.
 *
 * Why light DOM: antd styles are generated by CSS-in-JS into the document
 * head and every popup teleports to `body`; a shadow root would hide both.
 * The trade-off is that slots have to be bridged explicitly: antd components
 * call `slots.default?.()` directly instead of rendering `<slot>`, so the
 * wrapper supplies a native `<slot>` outlet at each declared slot position.
 */
export function defineAntwcElement(
  component: Component,
  options: AntwcElementOptions,
): VueElementConstructor {
  const slotNames = Array.from(new Set(['default', ...(options.slots ?? [])]));
  const declared = declarableProps(component, options.extraProps ?? {});
  const props = relaxPropTypes(declared);

  const excluded = new Set(options.excludeEvents ?? []);
  const events = Array.from(
    new Set([...normalizeEmits(component), ...(options.includeEvents ?? [])]),
  ).filter(name => !excluded.has(name));

  const prefix = options.eventPrefix === undefined ? EVENT_PREFIX : options.eventPrefix;

  const Wrapper = defineComponent({
    name: options.name ?? pascalCase(options.tag),
    inheritAttrs: false,
    props: props as any,
    setup(rawProps, {attrs}) {
      const host = useHost() as any;
      let inner: any = null;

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

      return () => {
        // Children live in `_slots` once the element connected. Only expose
        // slots that really have light-DOM content.
        const parsedSlots: Record<string, Node[]> = (host && host._slots) || {};
        const available = (name: string) => (parsedSlots[name]?.length ?? 0) > 0;

        const slotArgs: Record<string, () => VNode> = {};
        for (const name of slotNames) {
          if (!available(name)) continue;
          slotArgs[name] = () => h('slot', name === 'default' ? null : {name}) as VNode;
        }

        const forwarded: Record<string, (...args: unknown[]) => void> = {};
        for (const event of events) {
          forwarded[toHandlerKey(event)] = (...args: unknown[]) =>
            dispatch(host, toEventName(prefix, event), args);
        }

        const merged = mergeProps(
          coerceNumbers(rawProps as Record<string, unknown>, declared),
          options.deriveProps?.(host, parsedSlots) ?? {},
          filterAttrs(attrs as Record<string, unknown>),
          forwarded,
        );

        if (options.expose?.length) {
          (merged as any).ref = (instance: any) => {
            inner = instance;
          };
        }

        return h(component as any, merged, Object.keys(slotArgs).length ? slotArgs : undefined);
      };
    },
  });

  const ctor = defineCustomElement(Wrapper as any, {shadowRoot: false});
  scopeSlotOutlets(ctor);
  // Vue infers the element's prop bag from the wrapper's typed options; the
  // table is built at runtime, so the public shape is the generic one.
  return ctor as unknown as VueElementConstructor;
}
