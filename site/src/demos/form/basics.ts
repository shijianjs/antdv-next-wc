import type {AntdwcFormController, AntdwcFormRule} from '../../../../packages/antdv-next-wc/src/elements/form';
import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {
  button,
  checkbox,
  connectFields,
  field,
  followForm,
  form,
  formCard,
  input,
  note,
  output,
  password,
  radioButtons,
  radioGroup,
  readValues,
  resetForm,
  row,
  select,
  setControlValue,
  stack,
  submitButton,
  switchControl,
  validateForm,
} from './shared';
import type {FormItemHost} from './shared';
import './form-demo.css';

const basicCode = `const host = create('antdwc-form', element => {
  element.labelCol = {span: 8}
  element.wrapperCol = {span: 16}
})

const username = create('antdwc-form-item', item => {
  item.label = 'Username'
  item.name = 'username'
  item.rules = [{required: true, message: 'Please input your username!'}]
  item.append(create('antdwc-input'))
})

host.append(username)`;

function renderBasic(): HTMLElement {
  const value = output();
  const username = input();
  const pwd = password();
  const remember = checkbox('Remember me!', true);
  const host = form(
    {labelCol: {span: 8}, wrapperCol: {span: 16}, maxWidth: 600},
    [
      field(
        {label: 'Username', name: 'username', rules: [{required: true, message: 'Please input your username!'}]},
        username,
      ),
      field(
        {label: 'Password', name: 'password', rules: [{required: true, message: 'Please input your password!'}]},
        pwd,
      ),
      field({name: 'remember'}, remember),
      field({}, submitButton()),
    ],
  );
  host.style.background = '#fafafa';
  host.style.padding = '24px';
  host.style.borderRadius = '8px';
  followForm(host, value);
  const body = stack();
  body.append(host, value, note('Submit 调用 controller.validate()：值通过时发 antdwc-finish，失败发 antdwc-finish-failed。'));
  return body;
}

export const basicFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'basic',
  title: '基础表单',
  description: '用户名/密码必填，`antdwc-form` 统一持有 controller，`antdwc-form-item` 显式注册字段并回写校验状态。',
  code: basicCode,
  render: renderBasic,
};

const controlHooksCode = `const form = create('antdwc-form', element => {
  element.labelCol = {span: 8}
  element.wrapperCol = {span: 16}
})
const note = create('antdwc-form-item', item => {
  item.label = 'Note'
  item.name = 'note'
  item.rules = [{required: true}]
})
const gender = create('antdwc-form-item', item => {
  item.label = 'Gender'
  item.name = 'gender'
  item.rules = [{required: true}]
})
form.append(note, gender)`;

function renderControlHooks(): HTMLElement {
  const state = output();
  const noteInput = input();
  const gender = select(
    [
      {label: 'male', value: 'male'},
      {label: 'female', value: 'female'},
      {label: 'other', value: 'other'},
    ],
    undefined,
    undefined,
    'Select an option and change the note above',
  );
  (gender as unknown as {allowClear?: boolean}).allowClear = true;

  let customItem: FormItemHost | null = null;
  const actions = field(
    {},
    submitButton(),
    button('Reset', () => {
      resetForm(host);
      if (customItem && readValues(host).gender !== 'other') customItem.remove();
    }),
    button('Fill form', () => {
      setControlValue(noteInput, 'Hello world!');
      setControlValue(gender, 'male');
    }, 'link'),
  );

  const host = form(
    {labelCol: {span: 8}, wrapperCol: {span: 16}},
    [
      field({label: 'Note', name: 'note', rules: [{required: true}]}, noteInput),
      field({label: 'Gender', name: 'gender', rules: [{required: true}]}, gender),
      actions,
    ],
  );
  host.style.background = '#fafafa';
  host.style.padding = '24px';
  host.style.borderRadius = '8px';

  function showCustom(show: boolean): void {
    if (show && !customItem) {
      customItem = field({label: 'Customize Gender', name: 'customizeGender', rules: [{required: true}]}, input());
      host.insertBefore(customItem, actions);
      const controller = (host as unknown as {controller?: AntdwcFormController}).controller;
      if (controller) connectFields(host, customItem);
    }
    if (!show && customItem) {
      customItem.remove();
      customItem = null;
    }
  }

  gender.addEventListener('antdwc-update-value', (event) => {
    const value = String((event as CustomEvent).detail ?? '');
    const messages: Record<string, string> = {male: 'Hi, man!', female: 'Hi, lady!', other: 'Hi there!'};
    if (messages[value]) setControlValue(noteInput, messages[value]);
    showCustom(value === 'other');
  });
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('WC 里 setFieldsValue 改为对控件派发 antdwc-update-value；controller 提供读取、校验与重置。'));
  return body;
}

export const controlHooksFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'control-hooks',
  title: '表单方法调用',
  description: '用 controller 读取、校验、重置；Fill form 直接更新控件并冒泡事件，gender 联动 note 与自定义字段。',
  code: controlHooksCode,
  render: renderControlHooks,
};

const useFormCode = `const host = create('antdwc-form', element => {
  element.labelCol = {span: 8}
  element.wrapperCol = {span: 16}
})

const validate = () => host.controller.validate()
const reset = () => host.controller.resetFields()
const fill = () => {
  noteControl.value = 'Hello world!'
  noteControl.dispatchEvent(new CustomEvent('antdwc-update-value', {
    detail: 'Hello world!', bubbles: true, composed: true,
  }))
}`;

function renderUseForm(): HTMLElement {
  const state = output();
  const noteInput = input();
  const gender = select(
    [
      {label: 'male', value: 'male'},
      {label: 'female', value: 'female'},
      {label: 'other', value: 'other'},
    ],
    undefined,
    undefined,
    'Select an option',
  );
  const host = form(
    {labelCol: {span: 8}, wrapperCol: {span: 16}},
    [
      field({label: 'Note', name: 'note', rules: [{required: true}]}, noteInput),
      field({label: 'Gender', name: 'gender', rules: [{required: true}]}, gender),
      field(
        {},
        submitButton(),
        button('Validate', () => void validateForm(host)),
        button('Reset', () => resetForm(host)),
        button('Fill form', () => {
          setControlValue(noteInput, 'Hello world!');
          setControlValue(gender, 'male');
        }, 'link'),
      ),
    ],
  );
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('上游 useForm 的实例代理在 WC 中对应 host.controller：挂载即发布，方法始终从当前字段集合读取。'));
  return body;
}

export const useFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'use-form',
  title: 'useForm 实例',
  description: '`antdwc-controller-ready` 在挂载时发布 controller，等价于 useForm 代理，提交/校验/重置都走同一实例。',
  code: useFormCode,
  render: renderUseForm,
};

const useFormNameCode = `const loginUsername = create('antdwc-input')
const login = create('antdwc-form')
const loginItem = create('antdwc-form-item', item => {
  item.name = 'username'
  item.rules = [{required: true}]
  item.append(loginUsername)
})

const profileNickname = create('antdwc-input')
const profile = create('antdwc-form')
const profileItem = create('antdwc-form-item', item => {
  item.name = 'nickname'
  item.append(profileNickname)
})

sync.addEventListener('click', () => {
  login.controller.validate().then(({values}) => {
    profileNickname.value = values.username
    profileNickname.dispatchEvent(new CustomEvent('antdwc-update-value', {
      detail: values.username, bubbles: true, composed: true,
    }))
  })
})`;

function renderUseFormName(): HTMLElement {
  const loginUsername = input();
  const loginPassword = password();
  const login = form({labelCol: {span: 6}, wrapperCol: {span: 18}}, [
    field({label: 'Username', name: 'username', rules: [{required: true}]}, loginUsername),
    field({label: 'Password', name: 'password'}, loginPassword),
  ]);

  const nickname = input();
  const bio = input();
  const profile = form({labelCol: {span: 6}, wrapperCol: {span: 18}}, [
    field({label: 'Nickname', name: 'nickname'}, nickname),
    field({label: 'Bio', name: 'bio'}, bio),
  ]);

  const sync = button('Sync username → nickname', () => {
    void validateForm(login).then((result) => {
      if (!result.valid) return;
      setControlValue(nickname, String(result.values.username ?? ''));
    });
  }, 'primary');
  const resetAll = button('Reset all', () => {
    resetForm(login);
    resetForm(profile);
  });

  const body = stack();
  const loginCard = formCard('Login', login);
  const profileCard = formCard('Profile', profile);
  body.append(row(loginCard, profileCard), row(sync, resetAll));
  body.append(note('WC 没有按 name 连接多表单的隐式注册表；每个 antdwc-form 自己发布 controller，跨表单同步由页面代码完成。'));
  return body;
}

export const useFormNameDemo: DemoDefinition = {
  component: 'form',
  slug: 'use-form-name',
  title: '多表单联动',
  description: '两个独立 `antdwc-form` 各自持有 controller；同步按钮从一个表单校验取值并写入另一个表单的控件。',
  code: useFormNameCode,
  render: renderUseFormName,
};

const useFormRefCode = `const title = create('antdwc-form-item', item => {
  item.label = 'Title'
  item.name = 'title'
  item.rules = [{required: true, message: 'Please input the title of collection!'}]
})

const modal = create('antdwc-modal', element => {
  element.title = 'Create a new collection'
  element.okText = 'Create'
  element.cancelText = 'Cancel'
})
modal.addEventListener('antdwc-ok', () => {
  form.controller.validate().then(result => {
    if (result.valid) modal.open = false
  })
})`;

function renderUseFormRef(): HTMLElement {
  const title = input();
  const description = create('antdwc-textarea', (element) => {
    element.rows = 3;
  });
  const modifier = radioGroup(
    [
      {label: 'Public', value: 'public'},
      {label: 'Private', value: 'private'},
    ],
    'public',
  );
  const host = form({layout: 'vertical', maxWidth: 520}, [
    field({label: 'Title', name: 'title', rules: [{required: true, message: 'Please input the title of collection!'}]}, title),
    field({label: 'Description', name: 'description'}, description),
    field({name: 'modifier'}, modifier),
  ]);

  const result = output('no collection yet');
  const modal = create('antdwc-modal', (element) => {
    element.title = 'Create a new collection';
    element.okText = 'Create';
    element.cancelText = 'Cancel';
    element.focusable = {trap: false};
    element.append(host);
  });
  modal.addEventListener('antdwc-ok', () => {
    void validateForm(host).then((validation) => {
      if (!validation.valid) return;
      result.textContent = JSON.stringify(validation.values, null, 2);
      modal.open = false;
    });
  });
  modal.addEventListener('antdwc-cancel', () => {
    modal.open = false;
  });

  const body = stack();
  body.append(
    button('New Collection', () => {
      modal.open = true;
    }, 'primary'),
    result,
    modal,
    note('模板 ref 的显式绑定对应 WC 的 controller 属性；Modal 的 Create 在外部调用 form.controller.validate()。'),
  );
  return body;
}

export const useFormRefDemo: DemoDefinition = {
  component: 'form',
  slug: 'use-form-ref',
  title: '弹窗中的表单实例',
  description: '弹窗延迟挂载，外部按钮通过提前拿到的 controller 触发校验；校验通过后才关闭并展示创建结果。',
  code: useFormRefCode,
  render: renderUseFormRef,
};

const layoutCode = `const host = create('antdwc-form')
const layout = create('antdwc-radio-group', group => {
  group.optionType = 'button'
  group.options = [
    {label: 'Horizontal', value: 'horizontal'},
    {label: 'Vertical', value: 'vertical'},
    {label: 'Inline', value: 'inline'},
  ]
})
layout.addEventListener('antdwc-update-value', event => {
  host.layout = event.detail
  for (const item of host.querySelectorAll('antdwc-form-item')) {
    item.layout = event.detail
  }
})`;

function renderLayout(): HTMLElement {
  const layoutChoice = radioButtons(
    [
      {label: 'Horizontal', value: 'horizontal'},
      {label: 'Vertical', value: 'vertical'},
      {label: 'Inline', value: 'inline'},
    ],
    'horizontal',
  );
  const fieldA = input('input placeholder');
  const fieldB = input('input placeholder');
  const host = form({layout: 'horizontal'}, [
    field({label: 'Form Layout', name: 'layout'}, layoutChoice),
    field({label: 'Field A', name: 'fieldA'}, fieldA),
    field({label: 'Field B', name: 'fieldB'}, fieldB),
    field({}, button('Submit', undefined, 'primary')),
  ]);
  layoutChoice.addEventListener('antdwc-update-value', (event) => {
    const next = String((event as CustomEvent).detail) as 'horizontal' | 'vertical' | 'inline';
    host.layout = next;
    host.style.maxWidth = next === 'inline' ? 'none' : '600px';
    for (const item of Array.from(host.querySelectorAll('antdwc-form-item'))) {
      item.layout = next;
    }
  });
  const body = stack();
  body.append(host, note('布局切换同时写 form 与 item 的 layout：controller 是普通对象，非响应式，字段布局由页面显式同步。'));
  return body;
}

export const layoutFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'layout',
  title: '表单布局',
  description: 'horizontal / vertical / inline 三种布局，通过同时更新宿主与字段的 `layout` 即时切换。',
  code: layoutCode,
  render: renderLayout,
};

function renderLayoutMultiple(): HTMLElement {
  const horizontalForm = form({layout: 'horizontal'}, [
    field({label: 'horizontal', name: 'horizontal', rules: [{required: true}], labelCol: {span: 4}, wrapperCol: {span: 20}}, input()),
    field({label: 'vertical', name: 'vertical', rules: [{required: true}], layout: 'vertical'}, input()),
    field({label: 'vertical2', name: 'vertical2', rules: [{required: true}], layout: 'vertical'}, input()),
  ]);
  const verticalForm = form({layout: 'vertical'}, [
    field({label: 'vertical', name: 'vertical', rules: [{required: true}]}, input()),
    field({label: 'vertical2', name: 'vertical2', rules: [{required: true}]}, input()),
    field({label: 'horizontal', name: 'horizontal', rules: [{required: true}], layout: 'horizontal', labelCol: {span: 4}, wrapperCol: {span: 20}}, input()),
  ]);
  const divider = create('antdwc-divider');
  const body = stack();
  body.append(horizontalForm, divider, verticalForm, note('字段级 layout 覆盖表单级默认值；两套布局可以在同一页面共存。'));
  return body;
}

export const layoutMultipleFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'layout-multiple',
  title: '多种布局混用',
  description: '同一表单里字段级 `layout` 覆盖表单默认，另一张表单整体使用相反的默认布局。',
  code: `const item = create('antdwc-form-item', element => {
  element.layout = 'vertical'
  element.label = 'vertical'
})
// form-level layout stays horizontal`,
  render: renderLayoutMultiple,
};

function renderDisabled(): HTMLElement {
  const controls: HTMLElement[] = [];
  const disabledCheckbox = checkbox('Form disabled', true);
  const innerCheckbox = checkbox('Checkbox', true);
  const radio = radioGroup([
    {label: 'Apple', value: 'apple'},
    {label: 'Pear', value: 'pear'},
  ], 'apple');
  const text = input();
  const choice = select([{label: 'Demo', value: 'demo'}]);
  const toggle = switchControl(false);
  const actionButton = button('Button');
  controls.push(innerCheckbox, radio, text, choice, toggle, actionButton);

  const host = form({labelCol: {span: 4}, wrapperCol: {span: 14}}, [
    field({label: 'Checkbox', name: 'checkbox'}, innerCheckbox),
    field({label: 'Radio', name: 'radio'}, radio),
    field({label: 'Input', name: 'input'}, text),
    field({label: 'Select', name: 'select'}, choice),
    field({label: 'Switch', name: 'switch'}, toggle),
    field({label: 'Button'}, actionButton),
  ]);
  const applyDisabled = (value: boolean): void => {
    for (const control of controls) (control as unknown as {disabled?: boolean}).disabled = value;
  };
  applyDisabled(true);
  disabledCheckbox.addEventListener('antdwc-update-checked', (event) => {
    applyDisabled(Boolean((event as CustomEvent).detail));
  });
  const body = stack();
  body.append(disabledCheckbox, host, note('WC 的 Form 不转发 disabled；页面把 disabled 逐个写到控件，避免跨 CE 的上下文继承。'));
  return body;
}

export const disabledFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'disabled',
  title: '表单禁用',
  description: '勾选 Form disabled 后逐个禁用 input / select / switch / checkbox / button。',
  code: `const controls = [input, select, switchControl, checkbox, button]
for (const control of controls) control.disabled = true`,
  render: renderDisabled,
};

function renderVariant(): HTMLElement {
  const variants = radioButtons(
    [
      {label: 'outlined', value: 'outlined'},
      {label: 'filled', value: 'filled'},
      {label: 'borderless', value: 'borderless'},
      {label: 'underlined', value: 'underlined'},
    ],
    'outlined',
  );
  const username = input('username');
  const pwd = password('password');
  const host = form({layout: 'vertical'}, [
    field({label: 'Variant', name: 'variant'}, variants),
    field({label: 'Username', name: 'username', rules: [{required: true}]}, username),
    field({label: 'Password', name: 'password', rules: [{required: true}]}, pwd),
  ]);
  const applyVariant = (variant: string): void => {
    for (const control of [username, pwd]) (control as unknown as {variant?: string}).variant = variant;
  };
  variants.addEventListener('antdwc-update-value', (event) => applyVariant(String((event as CustomEvent).detail)));
  const body = stack();
  body.append(host, note('Form 的 variant 不向下透传；这里按字段控件写入 outlined / filled / borderless / underlined。'));
  return body;
}

export const variantFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'variant',
  title: '表单变体',
  description: '切换四个 variant，输入框与密码框同步更新；表单本身不持有变体上下文。',
  code: `variants.addEventListener('antdwc-update-value', event => {
  username.variant = event.detail
  password.variant = event.detail
})`,
  render: renderVariant,
};

function renderRequiredMark(): HTMLElement {
  const choice = radioButtons(
    [
      {label: 'Default', value: 'default'},
      {label: 'Optional', value: 'optional'},
      {label: 'Hidden', value: 'hidden'},
      {label: 'Customize', value: 'customize'},
    ],
    'optional',
  );
  const fieldA = field({label: 'Field A', name: 'fieldA', required: true}, input('input placeholder'));
  const fieldB = field({label: 'Field B', name: 'fieldB'}, input('input placeholder'));
  const host = form({layout: 'vertical'}, [
    field({label: 'Required Mark', name: 'requiredMarkValue'}, choice),
    fieldA,
    fieldB,
    field({}, button('Submit', undefined, 'primary')),
  ]);
  const applyMark = (value: string): void => {
    fieldA.label = value === 'customize' ? 'Required · Field A' : 'Field A';
    fieldB.label = value === 'customize'
      ? 'Optional · Field B'
      : value === 'optional'
        ? 'Field B (optional)'
        : 'Field B';
    fieldA.required = value !== 'optional' && value !== 'hidden';
  };
  choice.addEventListener('antdwc-update-value', (event) => applyMark(String((event as CustomEvent).detail)));
  applyMark('optional');
  const body = stack();
  body.append(host, note('requiredMark 的 Default/Optional/Hidden 在 WC 中映射为字段 required 标记；Customize 用标签前缀表达。'));
  return body;
}

export const requiredMarkFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'required-mark',
  title: '必选样式',
  description: '切换默认星号、Optional / Hidden 状态，以及自定义 Required / Optional 标签前缀。',
  code: `fieldA.required = value !== 'optional' && value !== 'hidden'
fieldA.label = value === 'customize' ? 'Required · Field A' : 'Field A'`,
  render: renderRequiredMark,
};

function renderSize(): HTMLElement {
  const sizes = radioButtons(
    [
      {label: 'Small', value: 'small'},
      {label: 'Medium', value: 'medium'},
      {label: 'Large', value: 'large'},
    ],
    'medium',
  );
  const text = input();
  const choice = select([{label: 'Demo', value: 'demo'}]);
  const count = create('antdwc-input-number', (element) => {
    element.style.width = '100%';
  });
  const toggle = switchControl(true);
  const action = button('Button');
  const host = form({labelCol: {span: 4}, wrapperCol: {span: 14}}, [
    field({label: 'Form Size', name: 'size'}, sizes),
    field({label: 'Input', name: 'input'}, text),
    field({label: 'Select', name: 'select'}, choice),
    field({label: 'InputNumber', name: 'number'}, count),
    field({label: 'Switch', name: 'switch'}, toggle),
    field({label: 'Button'}, action),
  ]);
  const apply = (size: string): void => {
    for (const control of [text, choice, count, toggle, action]) (control as unknown as {size?: string}).size = size;
  };
  sizes.addEventListener('antdwc-update-value', (event) => apply(String((event as CustomEvent).detail)));
  const body = stack();
  body.append(host, note('size 不通过 Form 继承，单选框变化时逐个写入字段控件。'));
  return body;
}

export const sizeFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'size',
  title: '表单尺寸',
  description: 'Small / Medium / Large 三档同步到输入框、选择器、数字框、开关和按钮。',
  code: `sizes.addEventListener('antdwc-update-value', event => {
  for (const control of controls) control.size = event.detail
})`,
  render: renderSize,
};

function renderLayoutCanWrap(): HTMLElement {
  const username = input();
  const pwd = input();
  const pwd1 = input();
  const host = form(
    {labelCol: {flex: '110px'}, wrapperCol: {flex: 1}, colon: false},
    [
      field({label: 'Normal label', name: 'username', rules: [{required: true}]}, username),
      field({label: 'A super long label text', name: 'password', rules: [{required: true}]}, pwd),
      field({label: 'A super long label text', name: 'password1'}, pwd1),
      field({label: ' '}, button('Submit', undefined, 'primary')),
    ],
  );
  const body = stack();
  body.append(host, note('labelCol 用 flex 固定 110px，超长标签在窄列里换行；colon=false 去掉冒号。'));
  return body;
}

export const layoutCanWrapFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'layout-can-wrap',
  title: '标签换行',
  description: '标签列固定 110px，超长 label 换行展示，冒号关闭。',
  code: `form.labelCol = {flex: '110px'}
form.wrapperCol = {flex: 1}
form.colon = false`,
  render: renderLayoutCanWrap,
};

function renderWarningOnly(): HTMLElement {
  const state = output();
  const url = input('input placeholder');
  const host = form({layout: 'vertical'}, [
    field(
      {label: 'URL', name: 'url', rules: [
        {required: true},
        {type: 'url', warningOnly: true},
        {type: 'string', min: 6},
      ]},
      url,
    ),
    field(
      {},
      submitButton(),
      button('Fill', () => setControlValue(url, 'https://taobao.com/')),
    ),
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('warningOnly 规则只产生警告、不进入 errors，因此不会阻止 antdwc-finish。'));
  return body;
}

export const warningOnlyFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'warning-only',
  title: '警告校验',
  description: 'URL 规则带 `warningOnly`，格式不合规只提示警告；required 与 min 长度仍然阻塞提交。',
  code: `item.rules = [
  {required: true},
  {type: 'url', warningOnly: true},
  {type: 'string', min: 6},
]`,
  render: renderWarningOnly,
};

function renderUseWatch(): HTMLElement {
  const values = {username: 'Antdv Next', age: 18};
  const watched = output();
  const sync = (): void => {
    watched.textContent = JSON.stringify(values, null, 2);
  };
  const username = input('', values.username);
  const age = create('antdwc-input-number', (element) => {
    element.value = values.age;
    element.style.width = '100%';
  });
  const host = form({layout: 'vertical'}, [
    field({label: 'Username', name: 'username'}, username),
    field({label: 'Age', name: 'age'}, age),
    field({label: 'Watched Values'}, watched),
  ]);
  username.addEventListener('antdwc-update-value', (event) => {
    values.username = String((event as CustomEvent).detail ?? '');
    sync();
  });
  age.addEventListener('antdwc-update-value', (event) => {
    values.age = Number((event as CustomEvent).detail);
    sync();
  });
  sync();
  const body = stack();
  body.append(host, note('Vue watch 改为在控件事件上维护一份镜像状态，再渲染到 Watched Values。'));
  return body;
}

export const useWatchFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'useWatch',
  title: '监听表单字段',
  description: '输入变化时把 username / age 同步到页面状态，并在表单内实时渲染 JSON。',
  code: `username.addEventListener('antdwc-update-value', event => {
  values.username = event.detail
  render()
})`,
  render: renderUseWatch,
};

function renderValidateTrigger(): HTMLElement {
  const blurInput = input('blur to validate');
  const changeInput = input('change to validate');
  const host = form({layout: 'vertical'}, [
    field(
      {label: 'Validate on Blur', name: 'blurInput', validateTrigger: 'blur', rules: [{required: true, message: 'Please input on blur.'}]},
      blurInput,
    ),
    field(
      {label: 'Validate on Change', name: 'changeInput', validateTrigger: 'change', rules: [{required: true, message: 'Please input on change.'}]},
      changeInput,
    ),
  ]);
  const body = stack();
  body.append(
    host,
    note('第一个字段失焦才校验；第二个字段每次输入都校验。触发方式由字段的 validateTrigger 决定。'),
  );
  return body;
}

export const validateTriggerFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'validate-trigger',
  title: '校验触发时机',
  description: '`validate-trigger="blur"` 与 `"change"` 分别控制两个必填字段的校验时机。',
  code: `blurItem.validateTrigger = 'blur'
changeItem.validateTrigger = 'change'`,
  render: renderValidateTrigger,
};

function renderValidateOnly(): HTMLElement {
  const state = output('validate only does not paint field errors');
  const username = input('username');
  const pwd = password('password');
  const userItem = field({label: 'Username', name: 'username', rules: [{required: true}]}, username);
  const passItem = field({label: 'Password', name: 'password', rules: [{required: true}]}, pwd);
  const host = form({layout: 'vertical'}, [
    userItem,
    passItem,
    field(
      {},
      submitButton(),
      button('Validate Only', () => {
        void Promise.all([
          (userItem as unknown as {validateOnly: () => Promise<boolean>}).validateOnly(),
          (passItem as unknown as {validateOnly: () => Promise<boolean>}).validateOnly(),
        ]).then((result) => {
          const valid = result.every(Boolean);
          state.textContent = valid ? 'Validate only success' : 'Validate only failed (errors not painted)';
        });
      }),
    ),
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('validateOnly 计算规则但不写 errors/validateStatus，因此输入框保持原样。'));
  return body;
}

export const validateOnlyFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'validate-only',
  title: '仅校验',
  description: 'Validate Only 不更新字段的校验状态，只在下方输出成功或失败。',
  code: `item.validateOnly().then(ok => {
  state.textContent = ok ? 'success' : 'failed'
})`,
  render: renderValidateOnly,
};

function renderMessageRender(): HTMLElement {
  let locale: 'en' | 'zh' = 'en';
  const state = output();
  const messages = {
    username: {en: 'Please input your username', zh: '请输入用户名'},
    email: {en: 'Please input a valid email', zh: '请输入合法的邮箱'},
  };
  const username = input('username');
  const email = input('email');
  const usernameItem = field(
    {label: 'Username', name: 'username', rules: [{
      validator: (_rule: unknown, value: unknown) => value ? Promise.resolve() : Promise.reject(new Error(messages.username[locale])),
    }]},
    username,
  );
  const emailItem = field(
    {label: 'Email', name: 'email', rules: [{
      validator: (_rule: unknown, value: unknown) => {
        const text = String(value ?? '');
        if (!text) return Promise.reject(new Error(messages.email[locale]));
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)
          ? Promise.resolve()
          : Promise.reject(new Error(messages.email[locale]));
      },
    }]},
    email,
  );
  const localeChoice = radioGroup(
    [
      {label: 'English', value: 'en'},
      {label: '中文', value: 'zh'},
    ],
    'en',
  );
  const host = form({layout: 'vertical'}, [
    field({name: 'locale'}, localeChoice),
    usernameItem,
    emailItem,
    field({}, submitButton()),
  ]);
  localeChoice.addEventListener('antdwc-update-value', (event) => {
    locale = String((event as CustomEvent).detail) === 'zh' ? 'zh' : 'en';
    state.textContent = `locale: ${locale}`;
    void Promise.all([
      (usernameItem as unknown as {validate: () => Promise<boolean>}).validate(),
      (emailItem as unknown as {validate: () => Promise<boolean>}).validate(),
    ]);
  });
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('规则 message 用闭包读取当前 locale；切换语言后重新校验，已显示的提示随新语言刷新。'));
  return body;
}

export const messageRenderFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'message-render',
  title: '校验消息渲染',
  description: '校验消息在运行时按 locale 求值；切换 English / 中文 后用新语言重新校验已显示的错误。',
  code: `validator: (_rule, value) => value
  ? Promise.resolve()
  : Promise.reject(new Error(messages.username[locale]))`,
  render: renderMessageRender,
};

function renderFormZod(): HTMLElement {
  const state = output();
  const username = input();
  const email = input();
  const pwd = password();
  const website = input('https://');
  const host = form(
    {labelCol: {span: 6}, wrapperCol: {span: 18}},
    [
      field({label: 'Username', name: 'username', rules: [{validator: (_r: unknown, v: unknown) => String(v ?? '').length >= 3 ? Promise.resolve() : Promise.reject(new Error('Username must be at least 3 characters'))}]}, username),
      field({label: 'Email', name: 'email', rules: [{validator: (_r: unknown, v: unknown) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v ?? '')) ? Promise.resolve() : Promise.reject(new Error('Please enter a valid email'))}]}, email),
      field({label: 'Password', name: 'password', rules: [{validator: (_r: unknown, v: unknown) => {
        const text = String(v ?? '');
        if (text.length < 8) return Promise.reject(new Error('Password must be at least 8 characters'));
        if (!/[A-Z]/.test(text)) return Promise.reject(new Error('Must contain an uppercase letter'));
        if (!/\d/.test(text)) return Promise.reject(new Error('Must contain a number'));
        return Promise.resolve();
      }}]}, pwd),
      field({label: 'Website', name: 'website', rules: [{validator: (_r: unknown, v: unknown) => {
        const text = String(v ?? '');
        return !text || /^https?:\/\//.test(text) ? Promise.resolve() : Promise.reject(new Error('Please enter a valid URL'));
      }}]}, website),
      field({}, submitButton()),
    ],
  );
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('站点未安装 zod；这里用等价的 validator 规则演示 zod safeParse 失败时 throw 的行为。'));
  return body;
}

export const formZodDemo: DemoDefinition = {
  component: 'form',
  slug: 'form-zod',
  title: '与 zod 联动',
  description: '把 zod schema 的四条字段规则映射为 `validator`：失败抛出错误，错误信息进入 `help`。',
  code: `validator: async (_rule, value) => {
  const result = schema.safeParse(value)
  if (!result.success) throw new Error(result.error.issues[0].message)
}`,
  render: renderFormZod,
};
