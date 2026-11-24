import dayjs from 'dayjs';
import type {DemoDefinition} from '../../docs/demo/types';
import {create, slot} from '../../dom';
import {
  alert,
  button,
  checkbox,
  checkboxGroup,
  connectFields,
  datePicker,
  field,
  followForm,
  form,
  input,
  note,
  numberInput,
  output,
  password,
  radioButtons,
  radioGroup,
  rangePicker,
  rate,
  resetForm,
  select,
  slider,
  stack,
  submitButton,
  switchControl,
  text,
  timePicker,
  validateForm,
} from './shared';
import './form-demo.css';

function renderAdvancedSearch(): HTMLElement {
  const state = output();
  const values = new Map<string, unknown>();
  const grid = create('div', (element) => {
    element.className = 'form-demo-grid';
    element.dataset.expanded = 'false';
  });
  const searchResult = create('div', (element) => {
    element.className = 'form-demo-search-result';
    element.textContent = 'Search Result List';
  });
  const actions = create('div', (element) => {
    element.style.textAlign = 'end';
  });
  const host = form({maxWidth: 1080}, [grid, actions]);
  host.style.background = '#fafafa';
  host.style.padding = '24px';
  host.style.borderRadius = '8px';

  const options = [
    {value: '1', label: 'longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglong'},
    {value: '2', label: '222'},
  ];
  let expanded = false;
  let count = 6;

  function build(): void {
    grid.replaceChildren();
    for (let index = 1; index <= count; index += 1) {
      const name = `field-${index - 1}`;
      const isSelect = index % 3 === 1;
      const control = isSelect
        ? select(options, values.get(name) as string | undefined, undefined, 'Select')
        : input('placeholder', String(values.get(name) ?? ''));
      control.addEventListener('antdwc-update-value', (event) => {
        values.set(name, (event as CustomEvent).detail);
      });
      const item = field(
        {label: `Field ${index - 1}`, name, rules: [{required: true, message: isSelect ? 'Select something!' : 'Input something!'}]},
        control,
      );
      const cell = create('div', (element) => {
        element.style.padding = '0 0 12px';
        element.append(item);
      });
      grid.append(cell);
      grid.dataset.expanded = String(expanded);
      connectFields(host, item);
    }
  }

  actions.append(
    submitButton('Search'),
    button('Clear', () => {
      values.clear();
      build();
      resetForm(host);
    }),
    button('Expand', () => {
      expanded = !expanded;
      count = expanded ? 10 : 6;
      (actions.lastElementChild as HTMLElement).textContent = expanded ? 'Collapse' : 'Expand';
      build();
    }, 'link'),
  );
  build();
  followForm(host, state);
  const body = stack();
  body.append(host, searchResult, state, note('10 个候选字段按 fieldCount 重建；折叠时隐藏字段直接移除，避免空字段阻塞校验。'));
  return body;
}

export const advancedSearchFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'advanced-search',
  title: '高级搜索',
  description: '展开后从 6 个字段增加到 10 个；每三个一中放下拉框，Clear 重置全部值。',
  code: `const count = expanded ? 10 : 6
for (let i = 1; i <= count; i += 1) {
  const item = field({name: \`field-\${i - 1}\`}, control)
  connectFields(host, item)
}`,
  render: renderAdvancedSearch,
};

function renderFormInModal(): HTMLElement {
  const result = output('no collection yet');
  const title = input();
  const description = create('antdwc-textarea', (element) => {
    element.rows = 3;
  });
  const modifier = radioGroup([
    {label: 'Public', value: 'public'},
    {label: 'Private', value: 'private'},
  ], 'public');
  const host = form({layout: 'vertical', maxWidth: 520}, [
    field({label: 'Title', name: 'title', rules: [{required: true, message: 'Please input the title of collection!'}]}, title),
    field({label: 'Description', name: 'description'}, description),
    field({name: 'modifier'}, modifier),
  ]);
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
    note('弹窗关闭不销毁表单；Cancel 只收起，Create 校验通过后写结果。'),
  );
  return body;
}

export const formInModalDemo: DemoDefinition = {
  component: 'form',
  slug: 'form-in-modal',
  title: '弹出层表单',
  description: 'New Collection 打开弹窗，Create 在弹窗内校验，成功后关闭并展示提交值。',
  code: `modal.addEventListener('antdwc-ok', () => {
  form.controller.validate().then(({valid, values}) => {
    if (valid) close(values)
  })
})`,
  render: renderFormInModal,
};

function renderTimeControls(): HTMLElement {
  const state = output();
  const dateValue = datePicker();
  const dateTimeValue = datePicker(true);
  const monthValue = datePicker(false, 'month');
  const rangeValue = rangePicker();
  const rangeTimeValue = rangePicker(true);
  const timeValue = timePicker();
  const host = form({labelCol: {span: 8}, wrapperCol: {span: 16}}, [
    field({label: 'DatePicker', name: 'datePicker', rules: [{type: 'object', required: true, message: 'Please select time!'}]}, dateValue),
    field({label: 'DatePicker[showTime]', name: 'dateTimePicker', rules: [{type: 'object', required: true, message: 'Please select time!'}]}, dateTimeValue),
    field({label: 'MonthPicker', name: 'monthPicker', rules: [{type: 'object', required: true, message: 'Please select time!'}]}, monthValue),
    field({label: 'RangePicker', name: 'rangePicker', rules: [{type: 'array', required: true, message: 'Please select time!'}]}, rangeValue),
    field({label: 'RangePicker[showTime]', name: 'rangeTimePicker', rules: [{type: 'array', required: true, message: 'Please select time!'}]}, rangeTimeValue),
    field({label: 'TimePicker', name: 'timePicker', rules: [{type: 'object', required: true, message: 'Please select time!'}]}, timeValue),
    field({}, submitButton()),
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('Date/Time 控件的值是 dayjs 对象；JSON 输出时按 ISO 字符串序列化。'));
  return body;
}

export const timeControlsFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'time-related-controls',
  title: '时间类控件',
  description: '六个日期/时间控件分别配置 object / array 必填规则，提交输出当前选择。',
  code: `dateItem.rules = [{type: 'object', required: true}]
rangeItem.rules = [{type: 'array', required: true}]`,
  render: renderTimeControls,
};

function renderWithoutFormCreate(): HTMLElement {
  const tips = 'A prime is a natural number greater than 1 that has no positive divisors other than 1 and itself.';
  const item = field(
    {label: 'Prime between 8 & 12', labelCol: {span: 7}, wrapperCol: {span: 12}, help: tips, validateStatus: 'success'},
    numberInput(11, 8, 12),
  );
  const numberControl = item.querySelector('antdwc-input-number') as HTMLElementTagNameMap['antdwc-input-number'];
  const validatePrime = (value: number): void => {
    if (value === 11) {
      item.validateStatus = 'success';
      item.help = tips;
      return;
    }
    item.validateStatus = 'error';
    item.help = 'The prime between 8 and 12 is 11!';
  };
  numberControl?.addEventListener('antdwc-update-value', (event) => {
    validatePrime(Number((event as CustomEvent).detail ?? 0));
  });
  const host = form({}, [item]);
  const body = stack();
  body.append(host, note('字段没有 name/rules，校验状态与 help 由输入事件手写；Form 只提供布局壳。'));
  return body;
}

export const withoutFormCreateDemo: DemoDefinition = {
  component: 'form',
  slug: 'without-form-create',
  title: '手动校验',
  description: '8–12 之间只有 11 是质数；输入变化时直接写 `validateStatus` 与 `help`。',
  code: `if (value === 11) item.validateStatus = 'success'
else {
  item.validateStatus = 'error'
  item.help = 'The prime between 8 and 12 is 11!'
}`,
  render: renderWithoutFormCreate,
};

function renderValidateStatic(): HTMLElement {
  const inputWithPrefix = input('Warning');
  inputWithPrefix.append(slot('prefix', text('☺')));
  const host = form({labelCol: {span: 6}, wrapperCol: {span: 14}}, [
    field({label: 'Fail', validateStatus: 'error', help: 'Should be combination of numbers & alphabets'}, input('unavailable choice')),
    field({label: 'Warning', validateStatus: 'warning'}, inputWithPrefix),
    field({label: 'Validating', validateStatus: 'validating', help: 'The information is being validated...', hasFeedback: true}, input("I'm the content is being validated")),
    field({label: 'Success', validateStatus: 'success', hasFeedback: true}, input("I'm the content")),
    field({label: 'Error', validateStatus: 'error', hasFeedback: true}, datePicker()),
    field({label: 'Warning', validateStatus: 'warning', hasFeedback: true}, select([{label: 'Option 1', value: '1'}, {label: 'Option 2', value: '2'}], undefined, undefined, "I'm Select")),
    field({label: 'Success', validateStatus: 'success', hasFeedback: true}, numberInput()),
    field({label: 'Fail', validateStatus: 'error', hasFeedback: true}, create('antdwc-textarea', (element) => {
      element.allowClear = true;
      element.showCount = true;
    })),
  ]);
  const body = stack();
  body.append(host, note('validateStatus / help 直接传给字段，不经过规则引擎；用于静态示意各状态。'));
  return body;
}

export const validateStaticFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'validate-static',
  title: '校验状态展示',
  description: 'error / warning / validating / success 四种静态状态覆盖 input、date、select、number 与 textarea。',
  code: `item.validateStatus = 'validating'
item.help = 'The information is being validated...'`,
  render: renderValidateStatic,
};

function renderDynamicRule(): HTMLElement {
  const state = output();
  const requiredNick = {value: false};
  const username = input('Please input your name');
  const nickname = input('Please input your nickname');
  const nickItem = field({label: 'Nickname', name: 'nickname', labelCol: {span: 4}, wrapperCol: {span: 8}}, nickname);
  const check = checkbox('Nickname is required');
  const host = form({}, [
    field({label: 'Name', name: 'username', labelCol: {span: 4}, wrapperCol: {span: 8}, rules: [{required: true, message: 'Please input your name'}]}, username),
    nickItem,
    field({labelCol: {span: 4}, wrapperCol: {span: 8, offset: 4}}, check),
    field({labelCol: {span: 4}, wrapperCol: {span: 8, offset: 4}}, button('Check', () => {
      void validateForm(host).then((validation) => {
        state.textContent = validation.valid
          ? `Success\n${JSON.stringify(validation.values, null, 2)}`
          : `Failed\n${validation.errors.map(error => error.message).join('\n')}`;
      });
    }, 'primary')),
    state,
  ]);
  check.addEventListener('antdwc-update-checked', (event) => {
    requiredNick.value = Boolean((event as CustomEvent).detail);
    nickItem.rules = requiredNick.value ? [{required: true, message: 'Please input your nickname'}] : [];
  });
  const body = stack();
  body.append(host, note('checkbox 切换后直接替换 nickname 的 rules；下次 Check 才按新规则校验。'));
  return body;
}

export const dynamicRuleFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'dynamic-rule',
  title: '动态规则',
  description: '勾选 Nickname is required 后替换字段规则，Check 输出通过值或错误列表。',
  code: `nickItem.rules = checkNick
  ? [{required: true, message: 'Please input your nickname'}]
  : []`,
  render: renderDynamicRule,
};

function renderDependencies(): HTMLElement {
  const state = output();
  const pwdMirror = {password: ''};
  const passwordControl = input();
  passwordControl.addEventListener('antdwc-update-value', (event) => {
    pwdMirror.password = String((event as CustomEvent).detail ?? '');
  });
  const pre = create('pre', (element) => {
    element.className = 'form-demo-output';
    element.textContent = 'Only update when password2 changed:';
  });
  const host = form({layout: 'vertical'}, [
    alert('Try modify `Password2` and then modify `Password`', 'info'),
    field({label: 'Password', name: 'password', rules: [{required: true}]}, passwordControl),
    field({
      label: 'Confirm Password',
      name: 'password2',
      rules: [
        {required: true},
        {
          validator: (_rule: unknown, value: unknown) => !value || value === pwdMirror.password
            ? Promise.resolve()
            : Promise.reject(new Error('The new password that you entered do not match!')),
        },
      ],
    }, input()),
    pre,
    field({}, submitButton()),
    state,
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('确认密码 validator 读取 password 的镜像值；修改 password 后再改 password2 会重新比较。'));
  return body;
}

export const dependenciesFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'form-dependencies',
  title: '字段依赖校验',
  description: '确认密码依赖 password 当前值，不匹配时提示错误；提交结果在下方输出。',
  code: `validator: (_rule, value) => value === mirror.password
  ? Promise.resolve()
  : Promise.reject(new Error('Passwords do not match!'))`,
  render: renderDependencies,
};

function renderGetValueProps(): HTMLElement {
  const state = output();
  const model = {date: String(dayjs('2024-01-01').valueOf())};
  const picker = datePicker();
  picker.value = dayjs(Number(model.date));
  picker.addEventListener('antdwc-update-value', (event) => {
    const value = (event as CustomEvent).detail;
    model.date = value && typeof (value as {valueOf?: () => number}).valueOf === 'function'
      ? String((value as {valueOf: () => number}).valueOf())
      : '';
    state.textContent = `date: ${model.date}`;
  });
  const host = form({labelCol: {span: 8}, wrapperCol: {span: 16}}, [
    field({label: 'Date', name: 'date', rules: [{required: true}]}, picker),
    field({}, submitButton()),
  ]);
  followForm(host, state);
  state.textContent = `date: ${model.date}`;
  const body = stack();
  body.append(host, state, note('DatePicker 的 dayjs 值在事件里转换回时间戳字符串；提交输出仍是 dayjs 对象。'));
  return body;
}

export const getValuePropsFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'getValueProps-normalize',
  title: '值转换',
  description: '模型里存时间戳字符串，DatePicker 显示 dayjs；两边通过更新事件互相转换。',
  code: `picker.addEventListener('antdwc-update-value', event => {
  model.date = String(event.detail.valueOf())
})`,
  render: renderGetValueProps,
};

function renderScrollToField(): HTMLElement {
  const state = output('submit to validate');
  const username = input();
  const occupation = select([
    {label: 'Designer', value: 'designer'},
    {label: 'Developer', value: 'developer'},
    {label: 'Product Manager', value: 'product-manager'},
  ]);
  const motto = create('antdwc-textarea', (element) => {
    element.rows = 4;
  });
  const bio = create('antdwc-textarea', (element) => {
    element.rows = 6;
  });
  const bioItem = field({label: 'Bio', name: 'bio', rules: [{required: true}]}, bio);
  const host = form({labelCol: {span: 6}, wrapperCol: {span: 14}}, [
    field({}, button('Scroll to Bio', () => bioItem.scrollIntoView({behavior: 'smooth', block: 'end'}))),
    field({label: 'Username', name: 'username', rules: [{required: true}]}, username),
    field({label: 'Occupation', name: 'occupation'}, occupation),
    field({label: 'Motto', name: 'motto'}, motto),
    bioItem,
    field({}, submitButton(), button('Reset', () => resetForm(host))),
    state,
  ]);
  host.style.paddingBlock = '32px';
  host.addEventListener('antdwc-finish-failed', (event) => {
    const first = (event as CustomEvent).detail.errors?.[0] as {name?: string | Array<string | number>} | undefined;
    if (!first) return;
    const key = Array.isArray(first.name) ? first.name.join('.') : first.name;
    const target = Array.from(host.querySelectorAll('antdwc-form-item')).find((item) => {
      const name = item.name;
      const value = Array.isArray(name) ? name.join('.') : name;
      return value === key;
    });
    target?.scrollIntoView({behavior: 'smooth', block: 'end'});
  });
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('Controller 不内置 scrollToError；页面监听 finish-failed，按错误 name 找到字段并 scrollIntoView。'));
  return body;
}

export const scrollToFieldFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'validate-scroll-to-field',
  title: '滚动到错误字段',
  description: 'Scroll to Bio 直接滚动字段；提交失败时按第一条错误定位并滚动。',
  code: `host.addEventListener('antdwc-finish-failed', event => {
  const name = event.detail.errors[0].name
  findItem(name)?.scrollIntoView({block: 'end'})
})`,
  render: renderScrollToField,
};

function renderValidateOther(): HTMLElement {
  const state = output();
  const count = numberInput(3, 1, 10);
  const countLine = create('div', (element) => {
    element.style.display = 'flex';
    element.style.alignItems = 'center';
    element.style.gap = '8px';
  });
  countLine.append(count, text('machines'));
  const host = form({labelCol: {span: 6}, wrapperCol: {span: 14}}, [
    field({label: 'Plain Text'}, text('China')),
    field({label: 'Select', name: 'select', hasFeedback: true, rules: [{required: true, message: 'Please select your country!'}]}, select(
      [{label: 'China', value: 'china'}, {label: 'U.S.A', value: 'usa'}],
      undefined,
      undefined,
      'Please select a country',
    )),
    field({label: 'Select[multiple]', name: 'selectMultiple', rules: [{required: true, message: 'Please select your favourite colors!', type: 'array'}]}, select(
      [{label: 'Red', value: 'red'}, {label: 'Green', value: 'green'}, {label: 'Blue', value: 'blue'}],
      [],
      'multiple',
      'Please select favourite colors',
    )),
    field({label: 'InputNumber'}, countLine),
    field({label: 'Switch', name: 'switch'}, switchControl(false)),
    field({label: 'Slider', name: 'slider'}, slider(30, {0: 'A', 20: 'B', 40: 'C', 60: 'D', 80: 'E', 100: 'F'})),
    field({label: 'Radio.Group', name: 'radioGroup'}, radioGroup([
      {label: 'item 1', value: 'a'},
      {label: 'item 2', value: 'b'},
      {label: 'item 3', value: 'c'},
    ], 'a')),
    field({label: 'Radio.Button', name: 'radioButton', rules: [{required: true, message: 'Please pick an item!'}]}, radioButtons([
      {label: 'item 1', value: 'a'},
      {label: 'item 2', value: 'b'},
      {label: 'item 3', value: 'c'},
    ], 'a')),
    field({label: 'Checkbox.Group', name: 'checkboxGroup'}, checkboxGroup([
      {label: 'A', value: 'A'},
      {label: 'B', value: 'B', disabled: true},
      {label: 'C', value: 'C'},
      {label: 'D', value: 'D'},
      {label: 'E', value: 'E'},
      {label: 'F', value: 'F'},
    ], ['A', 'B'])),
    field({label: 'Rate', name: 'rate'}, rate(3.5)),
    field({}, submitButton()),
  ]);
  followForm(host, state);
  const body = stack();
  body.append(host, state, note('Select / CheckboxGroup / Slider / Rate 的事件都冒泡到字段；每条规则独立校验。'));
  return body;
}

export const validateOtherFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'validate-other',
  title: '其他控件校验',
  description: 'Select、多选、数字框、开关、滑块、单选、复选组与评分共用一个表单的校验与提交。',
  code: `field({name: 'selectMultiple'}, select(colors, [], 'multiple'))
rules = [{required: true, type: 'array'}]`,
  render: renderValidateOther,
};

function renderStyleClass(): HTMLElement {
  const syncControls = (from: HTMLElement, to: HTMLElement): void => {
    from.addEventListener('antdwc-update-value', (event) => {
      const value = (event as CustomEvent).detail;
      (to as unknown as {value?: unknown}).value = value;
      to.dispatchEvent(new CustomEvent('antdwc-update-value', {detail: value, bubbles: true, composed: true}));
    });
  };
  const firstUser = input('Please enter username');
  const firstEmail = input('Please enter email');
  const secondUser = input('Please enter username');
  const secondEmail = input('Please enter email');
  syncControls(firstUser, secondUser);
  syncControls(secondUser, firstUser);
  syncControls(firstEmail, secondEmail);
  syncControls(secondEmail, firstEmail);

  const makeForm = (variant?: string): HTMLElementTagNameMap['antdwc-form'] => {
    const user = variant ? secondUser : firstUser;
    const email = variant ? secondEmail : firstEmail;
    const host = form({labelCol: {span: 4}, wrapperCol: {span: 20}, maxWidth: 800}, [
      field({label: 'UserName', name: 'username', rules: [{required: true, message: 'Please enter username!'}]}, user),
      field({label: 'Email', name: 'email', rules: [{required: true, message: 'Please enter email!'}]}, email),
      field({}, submitButton(), button('Reset', () => resetForm(host))),
    ]);
    if (variant) {
      for (const control of [user, email]) (control as unknown as {variant?: string}).variant = variant;
    }
    return host;
  };

  const first = makeForm();
  first.className = 'form-demo-root';
  const second = makeForm('filled');
  second.className = 'form-demo-filled';
  const body = stack();
  body.append(
    first,
    second,
    note('WC 的 Form 不接收 classes/styles；这里用宿主 class 表达 root 样式，第二张表单的 label/content 差异简化成整体边框。'),
  );
  return body;
}

export const styleClassFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'style-class',
  title: '语义样式',
  description: '两张表单共享输入值：第一张默认外观，第二张 filled 变体加蓝色边框；样式落在宿主 class 上。',
  code: `first.className = 'form-demo-root'
second.className = 'form-demo-filled'`,
  render: renderStyleClass,
};

function renderCol24(): HTMLElement {
  const state = output();
  const options = [
    {label: 'Bamboo', value: 'bamboo'},
    {label: 'Little', value: 'little'},
    {label: 'Light', value: 'light'},
  ];
  const selectA = field({label: 'Select', name: 'select'}, select(options, ['bamboo'], 'multiple'));
  selectA.style.boxShadow = '0 0 3px red';
  const formA = form({labelCol: {span: 24}, wrapperCol: {span: 24}}, [
    field({label: 'Username', name: 'username', rules: [{required: true, message: 'Please input your username!'}]}, input()),
    field({label: 'Password', name: 'password', rules: [{required: true, message: 'Please input your password!'}]}, password()),
    selectA,
    field({}, submitButton()),
  ]);
  const formB = form({labelCol: {span: 24}, wrapperCol: {span: 24}, maxWidth: 800}, [
    field({label: 'Username', name: 'username', rules: [{required: true, message: 'Please input your username!'}]}, input()),
    field({label: 'Password', name: 'password', rules: [{required: true, message: 'Please input your password!'}]}, password()),
    field({}, submitButton()),
  ]);
  const selectC = field({label: 'Select', name: 'select'}, select(options, ['bamboo'], 'multiple'));
  selectC.style.boxShadow = '0 0 3px red';
  const formC = form({layout: 'vertical'}, [
    selectC,
    field({label: 'col12', name: 'col12', labelCol: {span: 12}, wrapperCol: {span: 12}}, input()),
  ]);
  const body = stack();
  body.append(formA, formB, create('antdwc-divider'), formC, state, note('labelCol/wrapperCol 24 让标签独占一行；字段级 12/12 与 vertical 混排。'));
  followForm(formA, state);
  return body;
}

export const col24FormDemo: DemoDefinition = {
  component: 'form',
  slug: 'col-24-debug',
  title: '24 栅格调试',
  description: '标签与内容各占 24 栅格，另有一张响应式表单与 vertical 混排的 12/12 字段。',
  code: `form.labelCol = {span: 24}
form.wrapperCol = {span: 24}`,
  render: renderCol24,
};

function renderDisabledInput(): HTMLElement {
  const username = input('', 'Antdv Next');
  const level = select([{label: 'Normal', value: 'normal'}, {label: 'Admin', value: 'admin'}], 'normal');
  const count = numberInput(2);
  const action = button('Button');
  for (const control of [username, level, count, action]) {
    (control as unknown as {disabled?: boolean}).disabled = true;
  }
  const host = form({labelCol: {span: 6}, wrapperCol: {span: 14}}, [
    field({label: 'Username', name: 'username'}, username),
    field({label: 'Level', name: 'level'}, level),
    field({label: 'Count', name: 'count'}, count),
    field({label: 'Button'}, action),
  ]);
  const body = stack();
  body.append(host, note('每个控件显式 disabled；值保持 Antdv Next / normal / 2。'));
  return body;
}

export const disabledInputFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'disabled-input-debug',
  title: '禁用状态',
  description: '输入框、选择器、数字框与按钮全部禁用，用于检查占位、颜色与不可交互。',
  code: `input.disabled = true
select.disabled = true
number.disabled = true
button.disabled = true`,
  render: renderDisabledInput,
};

function renderLabelDebug(): HTMLElement {
  const longOne = 'longtextlongtextlongtextlongtextlongtextlongtextlongtext';
  const longTwo = 'longtext longtext longtext longtext longtext longtext longtext';
  const makeLabel = (value: string): HTMLElement =>
    create('span', (element) => {
      element.textContent = value;
      element.style.display = 'block';
      element.style.maxWidth = '110px';
      element.style.overflow = 'hidden';
      element.style.textOverflow = 'ellipsis';
      element.style.whiteSpace = 'nowrap';
    });

  const userItem = field({name: 'username'}, input());
  userItem.append(slot('label', makeLabel(longOne)));
  const pwdItem = field({name: 'password'}, password());
  pwdItem.append(slot('label', makeLabel(longTwo)));
  const host = form({labelCol: {span: 8}, wrapperCol: {span: 16}}, [userItem, pwdItem]);
  const body = stack();
  body.append(host, note('label 用具名插槽放入带 ellipsis 的 span；字段仍按 8/16 分栏。'));
  return body;
}

export const labelDebugFormDemo: DemoDefinition = {
  component: 'form',
  slug: 'label-debug',
  title: '标签省略',
  description: '两个超长标签在 110px 宽度内省略显示；label 走 slot 而不是纯字符串。',
  code: `item.append(slot('label', spanWithEllipsis))`,
  render: renderLabelDebug,
};

function renderSemantic(): HTMLElement {
  const usernameItem = field({
    label: 'Username',
    name: 'username',
    help: 'Use 4 to 16 characters.',
    rules: [{required: true, message: 'Please input your username!'}],
  }, input());
  const passwordItem = field({
    label: 'Password',
    name: 'password',
    help: 'Password must contain letters and numbers.',
    rules: [{required: true, message: 'Please input your password!'}, {min: 8, message: 'Use at least 8 characters.'}],
  }, password());
  usernameItem.className = 'form-semantic-item form-semantic-label';
  passwordItem.className = 'form-semantic-item';
  const host = form({labelCol: {span: 8}, wrapperCol: {span: 16}}, [usernameItem, passwordItem]);
  host.className = 'form-semantic-root';
  const body = stack();
  body.append(
    host,
    note('Form 的语义类名在 shadow 内部；WC 不接收 classes，这里把 root/label/item 标记放到宿主与字段宿主，方便检查结构边界。'),
  );
  return body;
}

export const semanticFormDemo: DemoDefinition = {
  component: 'form',
  slug: '_semantic',
  title: '语义结构',
  description: '给表单宿主与字段宿主挂 root/label/item 类名，展示可定位的语义边界与 help 区。',
  code: `form.className = 'form-semantic-root'
item.className = 'form-semantic-item'`,
  render: renderSemantic,
};
