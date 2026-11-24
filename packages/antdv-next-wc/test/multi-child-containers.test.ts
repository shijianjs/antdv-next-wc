import {afterEach, describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import '../src/elements';
import {shadowOf} from './helpers';

async function settle(): Promise<void> {
  await nextTick();
  await nextTick();
  await nextTick();
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('multi-child object models', () => {
  it('renders AvatarGroup avatars as components without shadow copies', async () => {
    const group = document.createElement('antdwc-avatar-group') as any;
    group.max = {count: 2};
    const first = document.createElement('antdwc-avatar') as any;
    first.append(document.createTextNode('A'));
    const second = document.createElement('antdwc-avatar') as any;
    second.src = 'https://example.com/b.png';
    group.append(first, second);
    document.body.append(group);
    await settle();

    const shadow = shadowOf(group);
    expect(shadow.querySelectorAll('.ant-avatar')).toHaveLength(2);
    expect(shadow.querySelectorAll('antdwc-avatar')).toHaveLength(0);
    expect(first.parentNode).toBe(group);
    expect(second.parentNode).toBe(group);

    const added = document.createElement('antdwc-avatar') as any;
    added.append(document.createTextNode('C'));
    group.append(added);
    await settle();
    expect(shadow.querySelectorAll('.ant-avatar')).toHaveLength(3);
  });

  it('turns Collapse panel descriptors into items and keeps body nodes', async () => {
    const collapse = document.createElement('antdwc-collapse') as any;
    const first = document.createElement('antdwc-collapse-panel') as any;
    first.key = '1';
    first.header = 'First';
    const firstBody = document.createTextNode('first body');
    first.append(firstBody);
    const second = document.createElement('antdwc-collapse-panel') as any;
    second.key = '2';
    second.header = 'Second';
    second.append(document.createTextNode('second body'));
    collapse.append(first, second);
    document.body.append(collapse);
    await settle();

    const shadow = shadowOf(collapse);
    expect(shadow.querySelectorAll('.ant-collapse-item')).toHaveLength(2);
    expect(first.parentNode).toBe(collapse);
    expect(firstBody.parentNode?.parentNode).toBe(collapse);
  });

  it('gives Carousel one shadow slide per child and projects the original nodes', async () => {
    const carousel = document.createElement('antdwc-carousel') as any;
    const first = document.createElement('div');
    first.textContent = 'one';
    const second = document.createElement('div');
    second.textContent = 'two';
    carousel.append(first, second);
    document.body.append(carousel);
    await settle();

    const shadow = shadowOf(carousel);
    expect(shadow.querySelectorAll('.antdwc-carousel-slide').length).toBeGreaterThanOrEqual(2);
    expect(first.getAttribute('slot')).toMatch(/^antdwc-panel-/);
    expect(second.getAttribute('slot')).toMatch(/^antdwc-panel-/);
  });

  it('renders the AutoComplete custom input as a real Input component', async () => {
    const auto = document.createElement('antdwc-auto-complete') as any;
    const textarea = document.createElement('antdwc-textarea') as any;
    textarea.placeholder = 'search';
    auto.append(textarea);
    document.body.append(auto);
    await settle();

    const shadow = shadowOf(auto);
    expect(shadow.querySelector('.ant-select-auto-complete')).not.toBeNull();
    expect(auto.querySelector('antdwc-textarea')).toBe(textarea);
  });

  it('renders FloatButtonGroup children as components with group context', async () => {
    const group = document.createElement('antdwc-float-button-group') as any;
    group.shape = 'square';
    const first = document.createElement('antdwc-float-button') as any;
    const second = document.createElement('antdwc-float-button') as any;
    second.icon = '?';
    group.append(first, second);
    document.body.append(group);
    await settle();

    const shadow = shadowOf(group);
    expect(shadow.querySelectorAll('.ant-float-btn').length).toBeGreaterThanOrEqual(2);
    expect(shadow.querySelectorAll('antdwc-float-button')).toHaveLength(0);
    expect(group.querySelector('antdwc-float-button')).toBe(first);
  });

  it('wraps BorderBeam content in a frame instead of cloning the child', async () => {
    const beam = document.createElement('antdwc-border-beam') as any;
    const card = document.createElement('div');
    card.style.borderRadius = '12px';
    card.textContent = 'card';
    beam.append(card);
    document.body.append(beam);
    await settle();

    const shadow = shadowOf(beam);
    const frame = shadow.querySelector('.antdwc-border-beam-frame');
    const layer = shadow.querySelector('.ant-border-beam');
    expect(frame).not.toBeNull();
    expect(layer?.parentElement).toBe(frame);
    expect(beam.querySelector('div')).toBe(card);
  });
});
