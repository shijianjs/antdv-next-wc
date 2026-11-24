import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {
  button,
  checkbox,
  compact,
  connectFields,
  deleteButton,
  field,
  followForm,
  form,
  input,
  note,
  numberInput,
  output,
  password,
  readValues,
  resetForm,
  row,
  select,
  stack,
  submitButton,
  text,
} from './shared';
import type {FormItemHost} from './shared';
import './form-demo.css';

const itemPathCode = `const name = create('antdwc-form-item', item => {
  item.name = ['user', 'name']
  item.label = 'User Name'
  item.rules = [{required: true}]
  item.append(create('antdwc-input'))
})

const email = create('antdwc-form-item', item => {
  item.name = ['user', 'contact', 'email']
  item.label = 'Email'
  item.rules = [{type: 'email'}]
  item.append(create('antdwc-input'))
})`;

function renderItemPath(): HTMLElement {
  const state = output();
  const host = form({layout: 'vertical'}, [
    field({label: 'User Name', name: ['user', 'name'], rules: [{required: true}]}, input()),
    field({label: 'Email', name: ['user', 'contact', 'email'], rules: [{type: 'email'}]}, input()),
    field(
      {label: 'Address'},
      field({label: 'City', name: ['addresses', 0, 'city'], rules: [{required: true}]}, input()),
      field({label: 'Street', name: ['addresses', 0, 'street']}, input()),
    ),
    field({}, submitButton()),
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('name 用数组表达嵌套路径；getFieldsValue 会把路径还原成 user / addresses 对象。'));
  return body;
}

export const itemPathFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'form-item-path',
  title: '嵌套路径',
  description: '字段名使用 `[\'user\',\'contact\',\'email\']` 与 `[\'addresses\',0,\'city\']`，提交时重建嵌套对象。',
  code: itemPathCode,
  render: renderItemPath,
};

function renderDynamicFormItem(): HTMLElement {
  const state = output();
  const rowsBox = stack();
  const actions = field(
    {},
    submitButton(),
  );
  const addBox = stack();
  const host = form({}, [rowsBox, addBox, actions]);
  const rows: Array<{item: FormItemHost; input: HTMLElement}> = [];

  function reindex(): void {
    rows.forEach((row, index) => {
      row.item.name = ['names', index];
      row.item.label = index === 0 ? 'Passengers' : '';
    });
  }

  function remove(index: number): void {
    if (rows.length <= 1) return;
    const row = rows[index];
    if (!row) return;
    row.item.remove();
    rows.splice(index, 1);
    reindex();
  }

  function add(value = '', atHead = false): void {
    const inputControl = input('passenger name', value);
    const line = create('div', (element) => {
      element.style.display = 'flex';
      element.style.alignItems = 'center';
      element.style.gap = '8px';
      element.style.width = '60%';
    });
    const item = field(
      {
        label: rows.length === 0 ? 'Passengers' : '',
        name: ['names', atHead ? 0 : rows.length],
        rules: [{required: true, message: "Please input passenger's name or delete this field."}],
      },
      line,
    );
    const row = {item, input: inputControl};
    line.append(inputControl, deleteButton(() => remove(rows.indexOf(row))));
    if (atHead) {
      rows.unshift(row);
      rowsBox.prepend(item);
    } else {
      rows.push(row);
      rowsBox.append(item);
    }
    connectFields(host, item);
    reindex();
  }

  add('');
  addBox.append(
    button('+ Add field', () => add(), 'dashed', true),
    button('+ Add field at head', () => add('The head item', true), 'dashed', true),
  );
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('增删字段后重新编号 names[i]；controller 通过字段的 name watch 自动换绑。'));
  return body;
}

export const dynamicFormItemDemo: DemoDefinition = {
  component: 'form',
  slug: 'dynamic-form-item',
  title: '动态增减表单项',
  description: 'Add field / Add field at head 插入新字段，删除后重排 `names[i]`，第一条保留 Passengers 标签。',
  code: `item.name = ['names', index]
rows.push(item)
connectFields(host, item)`,
  render: renderDynamicFormItem,
};

function renderDynamicFormItems(): HTMLElement {
  const state = output();
  const rowsBox = stack();
  const add = button('+ Add field', () => addUser(), 'dashed', true);
  const submit = field({}, submitButton());
  const host = form({}, [rowsBox, add, submit]);
  const users: Array<{row: HTMLElement; first: FormItemHost; last: FormItemHost}> = [];

  function reindex(): void {
    users.forEach((user, index) => {
      user.first.name = ['users', index, 'first'];
      user.last.name = ['users', index, 'last'];
    });
  }

  function remove(index: number): void {
    const user = users[index];
    if (!user) return;
    user.row.remove();
    users.splice(index, 1);
    reindex();
  }

  function addUser(): void {
    const first = field({name: ['users', users.length, 'first'], rules: [{required: true, message: 'Missing first name'}]}, input('First Name'));
    const last = field({name: ['users', users.length, 'last'], rules: [{required: true, message: 'Missing last name'}]}, input('Last Name'));
    const rowBox = create('div', (element) => {
      element.className = 'form-demo-list-item';
      element.append(first, last, deleteButton(() => remove(users.indexOf(entry))));
    });
    const entry = {row: rowBox, first, last};
    users.push(entry);
    rowsBox.append(rowBox);
    connectFields(host, first, last);
  }

  addUser();
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('每个用户是一组 first / last 字段；新增时使用当前 users.length 作为索引。'));
  return body;
}

export const dynamicFormItemsDemo: DemoDefinition = {
  component: 'form',
  slug: 'dynamic-form-items',
  title: '动态增减嵌套项',
  description: '按 `users[i].first` / `users[i].last` 增删用户行，提交后得到 users 数组。',
  code: `first.name = ['users', index, 'first']
last.name = ['users', index, 'last']`,
  render: renderDynamicFormItems,
};

interface SubRow {
  first: FormItemHost;
  second: FormItemHost;
  row: HTMLElement;
}

interface ItemRow {
  card: HTMLElementTagNameMap['antdwc-card'];
  name: FormItemHost;
  list: HTMLDivElement;
  subs: SubRow[];
}

function renderDynamicComplex(): HTMLElement {
  const preview = output('model snapshot');
  const cardsBox = stack();
  const addItem = button('+ Add Item', () => addCard(), 'dashed', true);
  const host = form(
    {labelCol: {span: 6}, wrapperCol: {span: 18}},
    [cardsBox, addItem, field({}, preview)],
  );
  const items: ItemRow[] = [];

  function refresh(): void {
    preview.textContent = JSON.stringify(readValues(host), null, 2);
  }

  function reindex(): void {
    items.forEach((item, index) => {
      item.card.title = `Item ${index + 1}`;
      item.name.name = ['items', index, 'name'];
      item.subs.forEach((sub, subIndex) => {
        sub.first.name = ['items', index, 'list', subIndex, 'first'];
        sub.second.name = ['items', index, 'list', subIndex, 'second'];
      });
    });
  }

  function removeSub(item: ItemRow, sub: SubRow): void {
    sub.row.remove();
    item.subs.splice(item.subs.indexOf(sub), 1);
    reindex();
    refresh();
  }

  function addSub(item: ItemRow): void {
    const first = field({name: ['items', items.indexOf(item), 'list', item.subs.length, 'first']}, input('first'));
    const second = field({name: ['items', items.indexOf(item), 'list', item.subs.length, 'second']}, input('second'));
    const subRow = create('div', (element) => {
      element.className = 'form-demo-sub-item';
      element.append(first, second, deleteButton(() => removeSub(item, entry)));
    });
    const entry: SubRow = {first, second, row: subRow};
    item.subs.push(entry);
    item.list.append(subRow);
    connectFields(host, first, second);
    refresh();
  }

  function removeItem(item: ItemRow): void {
    item.card.remove();
    items.splice(items.indexOf(item), 1);
    reindex();
    refresh();
  }

  function addCard(): void {
    const name = field({label: 'Name', name: ['items', items.length, 'name']}, input());
    const list = stack();
    const card = create('antdwc-card', (element) => {
      element.size = 'small';
      element.title = `Item ${items.length + 1}`;
    });
    const entry: ItemRow = {card, name, list, subs: []};
    card.append(
      deleteButton(() => removeItem(entry), '×'),
      name,
      field({label: 'List'}, list),
      button('+ Add Sub Item', () => addSub(entry), 'dashed', true),
    );
    items.push(entry);
    cardsBox.append(card);
    connectFields(host, name);
    addSub(entry);
  }

  addCard();
  host.addEventListener('antdwc-update-value', refresh);
  refresh();
  const body = stack();
  body.append(host, note('增删 item 与 sub item 后统一重编号；JSON 预览直接从 controller 读取当前字段值。'));
  return body;
}

export const dynamicFormItemsComplexDemo: DemoDefinition = {
  component: 'form',
  slug: 'dynamic-form-items-complex',
  title: '复杂动态嵌套表单',
  description: '多层 `items[i].list[j].first` 结构，卡片级增删和子项级增删都会重排路径并刷新 JSON 预览。',
  code: `sub.first.name = ['items', index, 'list', subIndex, 'first']
preview.textContent = JSON.stringify(host.controller.getFieldsValue(), null, 2)`,
  render: renderDynamicComplex,
};

function renderNestMessages(): HTMLElement {
  const state = output();
  const host = form(
    {
      labelCol: {span: 8},
      wrapperCol: {span: 16},
      validateMessages: {
        required: '${label} is required!',
        types: {email: '${label} is not a valid email!', number: '${label} is not a valid number!'},
        number: {range: '${label} must be between ${min} and ${max}'},
      },
    },
    [
      field({label: 'Name', name: ['user', 'name'], rules: [{required: true}]}, input()),
      field({label: 'Email', name: ['user', 'email'], rules: [{type: 'email'}]}, input()),
      field({label: 'Age', name: ['user', 'age'], rules: [{type: 'number', min: 0, max: 99}]}, numberInput()),
      field({label: 'Website', name: ['user', 'website']}, input()),
      field({label: 'Introduction', name: ['user', 'introduction']}, create('antdwc-textarea', (element) => {
        element.rows = 4;
      })),
      field({}, submitButton()),
    ],
  );
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('validateMessages 支持 ${label} / ${min} / ${max} 占位；嵌套路径决定提示里的 label。'));
  return body;
}

export const nestMessagesFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'nest-messages',
  title: '嵌套字段与自定义提示',
  description: '`user` 下四个字段共用一个 `validateMessages`，邮箱与年龄范围提示由模板字符串生成。',
  code: `form.validateMessages = {
  required: '\${label} is required!',
  types: {email: '\${label} is not a valid email!'},
}`,
  render: renderNestMessages,
};

function renderComplexControl(): HTMLElement {
  const state = output();
  const usernameLine = create('div', (element) => {
    element.style.display = 'flex';
    element.style.alignItems = 'center';
    element.style.gap = '12px';
  });
  usernameLine.append(input('Please input'), create('antdwc-typography-link', (element) => {
    element.href = '#API';
    element.textContent = 'Need Help?';
  }));
  const username = field({label: 'Username'}, usernameLine);
  const province = field(
    {name: ['address', 'province'], rules: [{required: true, message: 'Province is required'}]},
    select([{label: 'Zhejiang', value: 'Zhejiang'}, {label: 'Jiangsu', value: 'Jiangsu'}], undefined, undefined, 'Select province'),
  );
  const street = field(
    {name: ['address', 'street'], rules: [{required: true, message: 'Street is required'}]},
    input('Input street'),
  );
  const host = form({labelCol: {span: 8}, wrapperCol: {span: 16}}, [
    username,
    field({label: 'Address'}, row(province, street)),
    field({label: 'BirthDate'}, row(
      field({name: 'year', rules: [{required: true}]}, input('Input birth year')),
      field({name: 'month', rules: [{required: true}]}, input('Input birth month')),
    )),
    field({}, submitButton()),
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('WC 没有 noStyle 嵌套 Item；同一行的多个字段用布局容器组合，各自保留 name 与规则。'));
  return body;
}

export const complexFormControlDemo: DemoDefinition = {
  component: 'form',
  slug: 'complex-form-control',
  title: '复杂控件组合',
  description: '用户名与帮助链接同一行，地址和出生日期各用一组字段并排，所有字段仍独立校验。',
  code: `field({label: 'Address'}, row(provinceItem, streetItem))`,
  render: renderComplexControl,
};

function renderCustomizedControls(): HTMLElement {
  const state = output();
  const price = {number: 0, currency: 'rmb'};
  const amount = numberInput(0);
  amount.style.width = '100px';
  const currency = select(
    [{label: 'RMB', value: 'rmb'}, {label: 'Dollar', value: 'dollar'}],
    'rmb',
  );
  currency.style.width = '80px';
  const composite = create('span', (element) => {
    element.style.display = 'inline-flex';
    element.style.alignItems = 'center';
    element.append(amount, currency);
  });
  const priceItem = field(
    {
      label: 'Price',
      name: 'price',
      rules: [{
        validator: () => price.number > 0
          ? Promise.resolve()
          : Promise.reject(new Error('Price must be greater than zero!')),
      }],
    },
    composite,
  );
  amount.addEventListener('antdwc-update-value', (event) => {
    price.number = Number((event as CustomEvent).detail ?? 0);
  });
  currency.addEventListener('antdwc-update-value', (event) => {
    price.currency = String((event as CustomEvent).detail);
  });
  const host = form({layout: 'inline'}, [priceItem, field({}, submitButton())]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('自定义 PriceInput 用 number + select 组合；规则校验页面维护的 price 对象而不是单个控件值。'));
  return body;
}

export const customizedControlsFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'customized-form-controls',
  title: '自定义表单控件',
  description: '金额与币种组合成一个自定义控件，validator 读取组合对象，金额不大于 0 时提示错误。',
  code: `validator: () => price.number > 0
  ? Promise.resolve()
  : Promise.reject(new Error('Price must be greater than zero!'))`,
  render: renderCustomizedControls,
};

function renderGlobalState(): HTMLElement {
  const preview = output();
  const username = input('', 'Antdv Next');
  const email = input('', 'antdv@example.com');
  const fieldsValue = {
    username: 'Antdv Next',
    email: 'antdv@example.com',
  };
  const sync = (): void => {
    preview.textContent = JSON.stringify(fieldsValue, null, 2);
  };
  username.addEventListener('antdwc-update-value', (event) => {
    fieldsValue.username = String((event as CustomEvent).detail ?? '');
    sync();
  });
  email.addEventListener('antdwc-update-value', (event) => {
    fieldsValue.email = String((event as CustomEvent).detail ?? '');
    sync();
  });
  const host = form({layout: 'inline'}, [
    field({label: 'Username', name: 'username', rules: [{required: true, message: 'Username is required!'}]}, username),
    field({label: 'Email', name: ['profile', 'email']}, email),
  ]);
  sync();
  const body = stack();
  body.append(host, preview, note('WC 用控件事件维护外层状态；字段名可以是字符串或路径，外部状态按业务选择扁平或嵌套。'));
  return body;
}

export const globalStateFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'global-state',
  title: '外层状态同步',
  description: '内联表单把 username 与 profile.email 同步到外层对象，并实时渲染 JSON。',
  code: `email.addEventListener('antdwc-update-value', event => {
  state.email = event.detail
})`,
  render: renderGlobalState,
};

function renderFormContext(): HTMLElement {
  const result = output('submit main form to inspect values');
  const group = input();
  const usersBox = stack();
  const userHint = text('(No user yet.)', true);
  usersBox.append(userHint);
  const mainForm = form({labelCol: {span: 8}, wrapperCol: {span: 16}}, [
    field({label: 'Group Name', name: 'group', rules: [{required: true}]}, group),
    field({label: 'User List'}, usersBox),
    field(
      {wrapperCol: {offset: 8, span: 16}},
      submitButton(),
      button('Add User', () => {
        modal.open = true;
      }),
    ),
  ]);
  followForm(mainForm, result);

  const userName = input();
  const userAge = numberInput();
  const userForm = form({layout: 'vertical'}, [
    field({label: 'User Name', name: 'name', rules: [{required: true}]}, userName),
    field({label: 'User Age', name: 'age', rules: [{required: true}]}, userAge),
  ]);
  const modal = create('antdwc-modal', (element) => {
    element.title = 'Add User';
    element.okText = 'Create';
    element.cancelText = 'Cancel';
    element.focusable = {trap: false};
    element.append(userForm);
  });
  modal.addEventListener('antdwc-ok', () => {
    void (userForm as unknown as {validate: () => Promise<{values: Record<string, unknown>; valid: boolean}>}).validate()
      .then((validation) => {
        if (!validation.valid) return;
        if (userHint.isConnected) userHint.remove();
        const line = create('div', (element) => {
          element.className = 'form-demo-list-item';
          const avatar = create('antdwc-avatar', (node) => {
            node.textContent = String(validation.values.name ?? '?').slice(0, 1).toUpperCase();
          });
          element.append(avatar, String(`${validation.values.name} - ${validation.values.age}`));
        });
        usersBox.append(line);
        modal.open = false;
        resetForm(userForm);
      });
  });
  modal.addEventListener('antdwc-cancel', () => {
    modal.open = false;
    resetForm(userForm);
  });

  const body = stack();
  body.append(mainForm, result, modal, note('主表单与弹窗表单各自发布 controller；Create 在弹窗内校验，成功后把用户行写入主表单区域。'));
  return body;
}

export const formContextFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'form-context',
  title: '多表单协作',
  description: '主表单维护 Group Name 与用户列表，Add User 弹窗里的第二个表单校验通过后追加用户。',
  code: `modal.addEventListener('antdwc-ok', () => {
  userForm.controller.validate().then(({valid, values}) => {
    if (valid) users.push(values)
  })
})`,
  render: renderFormContext,
};

function renderInlineLogin(): HTMLElement {
  const state = output();
  const host = form({layout: 'inline'}, [
    field({name: 'username', rules: [{required: true, message: 'Please input your username!'}]}, input('Username')),
    field({name: 'password', rules: [{required: true, message: 'Please input your password!'}]}, password('Password')),
    field({}, submitButton('Log in')),
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('inline 布局没有标签列；图标前缀跨 CE 不可用，改用 placeholder 表达字段。'));
  return body;
}

export const inlineLoginFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'inline-login',
  title: '内联登录',
  description: '用户名/密码两个必填字段与登录按钮排成一行，提交后输出校验结果。',
  code: `form.layout = 'inline'
form.append(usernameItem, passwordItem, submitItem)`,
  render: renderInlineLogin,
};

function renderLogin(): HTMLElement {
  const state = output();
  const remember = checkbox('Remember me', true);
  const pwd = password('Password');
  const host = form({maxWidth: 360}, [
    field({name: 'username', rules: [{required: true, message: 'Please input your Username!'}]}, input('Username')),
    field({name: 'password', rules: [{required: true, message: 'Please input your Password!'}]}, pwd),
    field({}, create('div', (element) => {
      element.style.display = 'flex';
      element.style.justifyContent = 'space-between';
      element.style.alignItems = 'center';
      const forgot = create('antdwc-typography-link', (link) => {
        link.href = '#';
        link.textContent = 'Forgot password';
      });
      element.append(remember, forgot);
    })),
    field({}, submitButton('Log in')),
    field({}, create('div', (element) => {
      element.style.display = 'flex';
      element.style.alignItems = 'center';
      element.style.gap = '4px';
      element.append('or ');
      element.append(create('antdwc-typography-link', (link) => {
        link.href = '#';
        link.textContent = 'Register now!';
      }));
    })),
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('登录表单无标签；Remember me 与 Forgot password 同一行，Log in 按钮占满宽度。'));
  return body;
}

export const loginFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'login',
  title: '登录表单',
  description: '360px 宽的登录卡：用户名、密码、记住我、忘记密码与注册链接。',
  code: `form.maxWidth = 360
form.append(usernameItem, passwordItem, rememberItem, submitItem)`,
  render: renderLogin,
};

function renderRegister(): HTMLElement {
  const state = output();
  const residences = [
    {
      value: 'zhejiang',
      label: 'Zhejiang',
      children: [{value: 'hangzhou', label: 'Hangzhou', children: [{value: 'xihu', label: 'West Lake'}]}],
    },
    {
      value: 'jiangsu',
      label: 'Jiangsu',
      children: [{value: 'nanjing', label: 'Nanjing', children: [{value: 'zhonghuamen', label: 'Zhong Hua Men'}]}],
    },
  ];
  const pwdValue = {password: '', confirm: ''};
  const passwordControl = password();
  const confirmControl = password();
  passwordControl.addEventListener('antdwc-update-value', (event) => {
    pwdValue.password = String((event as CustomEvent).detail ?? '');
  });
  const website = autoCompleteValue('website');
  const host = form(
    {labelCol: {span: 8}, wrapperCol: {span: 16}},
    [
      field({label: 'E-mail', name: 'email', rules: [{type: 'email', message: 'The input is not valid E-mail!'}, {required: true, message: 'Please input your E-mail!'}]}, input()),
      field({label: 'Password', name: 'password', rules: [{required: true, message: 'Please input your password!'}], hasFeedback: true}, passwordControl),
      field({
        label: 'Confirm Password',
        name: 'confirm',
        hasFeedback: true,
        rules: [
          {required: true, message: 'Please confirm your password!'},
          {
            validator: (_rule: unknown, value: unknown) => !value || value === pwdValue.password
              ? Promise.resolve()
              : Promise.reject(new Error('The new password that you entered do not match!')),
          },
        ],
      }, confirmControl),
      field({label: 'Nickname', name: 'nickname', rules: [{required: true, message: 'Please input your nickname!'}]}, input()),
      field({label: 'Habitual Residence', name: 'residence', rules: [{required: true, message: 'Please select your habitual residence!'}]}, cascaderValue(residences, ['zhejiang', 'hangzhou', 'xihu'])),
      field({label: 'Phone Number', name: 'phone', rules: [{required: true, message: 'Please input your phone number!'}]}, compact(
        select([{label: '+86', value: '86'}, {label: '+87', value: '87'}], '86'),
        input(),
      )),
      field({label: 'Donation', name: 'donation', rules: [{required: true, message: 'Please input donation amount!'}]}, compact(
        numberInput(),
        select([{label: '$', value: 'USD'}, {label: '¥', value: 'CNY'}], 'USD'),
      )),
      field({label: 'Website', name: 'website', rules: [{required: true, message: 'Please input website!'}]}, website.host),
      field({label: 'Intro', name: 'intro', rules: [{required: true, message: 'Please input Intro'}]}, create('antdwc-textarea', (element) => {
        element.maxlength = 100;
        element.showCount = true;
      })),
      field({label: 'Gender', name: 'gender', required: true, rules: [{required: true, message: 'Please select your gender'}]}, select(
        [{label: 'Male', value: 'male'}, {label: 'Female', value: 'female'}, {label: 'Other', value: 'other'}],
        'male',
        undefined,
        'Please select gender!',
      )),
      field({label: 'Captcha', name: 'captcha', help: 'We must make sure that your are a human.'}, compact(input(), button('Get captcha'))),
      field({label: 'Agreement', name: 'agreement', wrapperCol: {offset: 8, span: 16}}, checkbox('I have read the agreement', false)),
      field({wrapperCol: {offset: 8, span: 16}}, submitButton('Register')),
    ],
  );
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('Cascader / AutoComplete / Compact 均按控件属性传入选项；confirm 规则读取密码镜像值。'));
  return body;
}

function autoCompleteValue(placeholder: string): {host: HTMLElementTagNameMap['antdwc-auto-complete']} {
  const inner = input(placeholder);
  const auto = create('antdwc-auto-complete', (element) => {
    element.placeholder = placeholder;
    element.options = [];
    element.style.width = '100%';
    element.append(inner);
  });
  inner.addEventListener('antdwc-update-value', (event) => {
    const value = String((event as CustomEvent).detail ?? '');
    auto.options = value ? ['.com', '.org', '.net'].map(domain => ({value: `${value}${domain}`})) : [];
  });
  return {host: auto};
}

function cascaderValue(
  options: Array<Record<string, unknown>>,
  value?: Array<string | number>,
): HTMLElementTagNameMap['antdwc-cascader'] {
  return create('antdwc-cascader', (element) => {
    element.options = options;
    if (value) element.value = value;
    element.style.width = '100%';
  });
}

export const registerFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'register',
  title: '注册表单',
  description: '完整注册流程：邮箱、密码与确认密码、昵称、地区级联、手机号、捐款、网站联想、简介、性别、验证码。',
  code: `confirm.rules = [
  {required: true, message: 'Please confirm your password!'},
  {validator: (_rule, value) => value === password.value
    ? Promise.resolve()
    : Promise.reject(new Error('Passwords do not match!'))},
]`,
  render: renderRegister,
};
