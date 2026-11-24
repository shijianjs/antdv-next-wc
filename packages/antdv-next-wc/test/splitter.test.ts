import {afterEach, describe, expect, it, vi} from 'vitest';
import {nextTick} from 'vue';

import {MountedContent, SlotContent, SlotRegistry} from '../src/core/content';
import '../src/elements';
import {SplitterPanelModel, type AntdwcSplitterElement} from '../src/elements/splitter';
import {shadowOf} from './helpers';

async function settle(): Promise<void> {
  await nextTick();
  await nextTick();
}

function splitterElement(): AntdwcSplitterElement {
  return document.createElement('antdwc-splitter') as unknown as AntdwcSplitterElement;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('content bridge', () => {
  it('projects a direct child without copying it', () => {
    const host = document.createElement('div');
    const child = document.createElement('div');
    host.append(child);
    const registry = new SlotRegistry(host);
    const content = new SlotContent([child]);
    content.prepare(registry);

    content.attach();
    expect(child.getAttribute('slot')).toMatch(/^antdwc-panel-/);

    content.detach();
    expect(child.hasAttribute('slot')).toBe(false);
    expect(child.parentNode).toBe(host);

    content.attach();
    expect(child.getAttribute('slot')).toMatch(/^antdwc-panel-/);
  });

  it('uses a light-DOM carrier for several or non-direct nodes', () => {
    const host = document.createElement('div');
    const first = document.createElement('span');
    const second = document.createElement('span');
    host.append(first, second);
    const registry = new SlotRegistry(host);
    const content = new SlotContent([first, second]);
    content.prepare(registry);

    content.attach();
    const carrier = host.querySelector('.antdwc-content');
    expect(carrier).not.toBeNull();
    expect(carrier?.getAttribute('slot')).toMatch(/^antdwc-panel-/);
    expect(first.parentNode).toBe(carrier);
    expect(second.parentNode).toBe(carrier);

    content.dispose();
    expect(host.querySelector('.antdwc-content')).toBeNull();
    expect(first.parentNode).toBe(host);
    expect(second.parentNode).toBe(host);
  });

  it('mounts nodes into a container for imperative content', () => {
    const node = document.createElement('div');
    const content = new MountedContent([node]);
    const container = document.createElement('div');

    content.attachContainer(container);
    expect(node.parentNode).toBe(container);

    content.detach();
    expect(node.parentNode).toBeNull();
  });
});

describe('splitter object model', () => {
  it('derives one panel per direct child and keeps the original nodes', async () => {
    const splitter = splitterElement();
    const left = document.createElement('div');
    const right = document.createElement('div');
    left.textContent = 'left';
    right.textContent = 'right';
    splitter.append(left, right);
    document.body.append(splitter);
    await settle();

    const shadow = shadowOf(splitter);
    expect(shadow.querySelectorAll('.ant-splitter-panel')).toHaveLength(2);
    expect(left.getAttribute('slot')).toMatch(/^antdwc-panel-/);
    expect(right.getAttribute('slot')).toMatch(/^antdwc-panel-/);
    expect(splitter.panels).toBeUndefined();

    const clicks = vi.fn();
    left.addEventListener('click', clicks);
    left.click();
    expect(clicks).toHaveBeenCalledOnce();
  });

  it('does not duplicate a nested splitter subtree', async () => {
    const container = document.createElement('div');
    const outer = splitterElement();
    const panel = document.createElement('div');
    const inner = document.createElement('antdwc-splitter');
    inner.append(document.createElement('div'), document.createElement('div'));
    panel.append(inner);
    outer.append(panel, document.createElement('div'));
    container.append(outer);
    document.body.append(container);
    await settle();

    expect(container.querySelectorAll('antdwc-splitter')).toHaveLength(2);
    expect(shadowOf(outer).querySelectorAll('.ant-splitter-panel')).toHaveLength(2);
  });

  it('accepts explicit panels and addPanel without losing derived models', async () => {
    const splitter = splitterElement();
    splitter.append(document.createElement('div'));
    document.body.append(splitter);
    await settle();

    const extra = new SplitterPanelModel({size: '30%'}, new SlotContent([document.createElement('div')]));
    splitter.addPanel(extra);
    await settle();

    expect(splitter.panels).toHaveLength(2);
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(2);

    splitter.removePanel(extra);
    await settle();
    expect(splitter.panels).toHaveLength(1);
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(1);
  });

  it('reacts to direct child additions and removals', async () => {
    const splitter = splitterElement();
    const first = document.createElement('div');
    splitter.append(first);
    document.body.append(splitter);
    await settle();
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(1);

    const second = document.createElement('div');
    splitter.append(second);
    await settle();
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(2);

    second.remove();
    await settle();
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(1);
  });

  it('keeps a text panel stable and removes it without resurrection', async () => {
    const splitter = splitterElement();
    const text = document.createTextNode('text panel');
    splitter.append(text, document.createElement('div'));
    document.body.append(splitter);
    await settle();
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(2);
    expect(text.parentElement?.classList.contains('antdwc-content')).toBe(true);

    text.remove();
    await settle();
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(1);
    expect(text.parentNode).toBeNull();
  });

  it('re-reads panel props on a host re-render', async () => {
    const splitter = splitterElement();
    const first = document.createElement('div') as HTMLDivElement & {resizable?: boolean};
    first.resizable = true;
    splitter.append(first, document.createElement('div'));
    document.body.append(splitter);
    await settle();

    const dragger = () => shadowOf(splitter).querySelector('.ant-splitter-bar-dragger');
    expect(dragger()?.getAttribute('aria-disabled')).toBe('false');

    first.resizable = false;
    (splitter as unknown as {styles?: unknown}).styles = {root: {height: '200px'}};
    await settle();
    expect(dragger()?.getAttribute('aria-disabled')).toBe('true');
  });

  it('releases explicit models when switching back to derived children', async () => {
    const splitter = splitterElement();
    splitter.append(document.createElement('div'));
    document.body.append(splitter);
    await settle();

    const external = document.createElement('div');
    const extra = new SplitterPanelModel({size: '30%'}, new SlotContent([external]));
    splitter.addPanel(extra);
    await settle();
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(2);

    splitter.panels = undefined;
    await settle();
    expect(shadowOf(splitter).querySelectorAll('.ant-splitter-panel')).toHaveLength(1);
    expect(external.parentNode).toBeNull();
  });
});
