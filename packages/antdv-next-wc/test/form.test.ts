import {beforeAll, describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import {shadowOf} from './helpers';

beforeAll(async () => {
  await import('../src/elements/form');
  await import('../src/elements/input');
});

async function settle(): Promise<void> {
  await nextTick();
  await nextTick();
  await new Promise(resolve => setTimeout(resolve, 0));
}

describe('antdwc-form controller', () => {
  it('registers form items through an explicit object, without DOM ancestry', async () => {
    const form = document.createElement('antdwc-form') as any;
    form.setAttribute('layout', 'vertical');
    const item = document.createElement('antdwc-form-item') as any;
    item.label = '用户名';
    item.name = 'username';
    item.required = true;
    item.rules = [{min: 3, message: '至少 3 个字符'}];
    const input = document.createElement('antdwc-input') as any;
    item.append(input);

    // Deliberately not a child of <antdwc-form>.
    document.body.append(form, item);
    await settle();

    item.controller = form.controller;
    await settle();

    expect(form.controller.fieldCount).toBe(1);
    expect(item.controller).toBe(form.controller);

    await expect(item.validate()).resolves.toBe(false);
    expect(item.getErrors()[0]).toContain('必填');
    expect(shadowOf(item).querySelector('.ant-form-item-explain-error')).not.toBeNull();

    input.dispatchEvent(
      new CustomEvent('antdwc-update-value', {detail: 'alice', bubbles: true, composed: true}),
    );
    await settle();
    await expect(item.validate()).resolves.toBe(true);
    expect(item.getErrors()).toEqual([]);
    expect(form.controller.getFieldsValue()).toEqual({username: 'alice'});
    expect(form.controller.getFieldValue('username')).toBe('alice');

    const result = await form.controller.validate();
    expect(result).toEqual({values: {username: 'alice'}, errors: [], valid: true});

    form.controller.resetFields();
    await settle();
    expect(item.getValue()).toBeUndefined();
    expect(item.getErrors()).toEqual([]);
  });

  it('publishes its controller through antdwc-controller-ready', async () => {
    const form = document.createElement('antdwc-form') as any;
    form.setAttribute('layout', 'vertical');
    let published: any;
    form.addEventListener('antdwc-controller-ready', (event: CustomEvent) => {
      published = event.detail;
    });

    document.body.append(form);
    await settle();
    expect(published).toBe(form.controller);

    const item = document.createElement('antdwc-form-item') as any;
    item.name = 'username';
    item.controller = published;
    item.append(document.createElement('antdwc-input'));
    form.append(item);
    await settle();

    expect(form.controller.fieldCount).toBe(1);
  });

  it('works standalone, with no controller at all', async () => {
    const item = document.createElement('antdwc-form-item') as any;
    item.label = '昵称';
    item.name = 'nickname';
    item.required = true;
    item.rules = [{min: 2, message: '至少 2 个字符'}];
    document.body.append(item);
    await settle();

    await expect(item.validate()).resolves.toBe(false);
    expect(item.getErrors()[0]).toContain('必填');
  });
});
