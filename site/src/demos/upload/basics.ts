import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {
  button,
  defaultFiles,
  dragger,
  fileList,
  followFileList,
  forestSrc,
  landscapeSrc,
  pictureTrigger,
  stack,
  stateLine,
  sunsetSrc,
  upload,
  violetSrc,
  type UploadFileModel,
} from './shared';
import './upload-demo.css';

const basicCode = `const fileList = []
const upload = create('antdwc-upload', element => {
  element.beforeUpload = () => false
  element.fileList = fileList
})
upload.append(create('antdwc-button', element => {
  element.textContent = 'Click to Upload'
}))

const state = create('p', element => element.textContent = 'files: 0')
upload.addEventListener('antdwc-change', event => {
  const next = event.detail.fileList
  upload.fileList = next
  state.textContent = \`files: \${next.length}\`
})

const body = create('div', element => element.className = 'upload-demo-stack')
body.append(upload, state)
return body`;

function renderBasic(): HTMLElement {
  const output = stateLine('files: 0');
  const host = upload((element) => {
    element.fileList = [];
    element.multiple = true;
    element.append(button('Click to Upload'));
  });
  followFileList(host, output);
  const body = stack();
  body.append(host, output);
  return body;
}

export const basicUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'basic',
  title: '点击上传',
  description:
    '`beforeUpload` 返回 `false`，文件进入本地列表但不发请求；`antdwc-change` 的 `detail.fileList` 写回 `fileList`。',
  code: basicCode,
  render: renderBasic,
};

const avatarCode = `const image = create('img')
image.className = 'upload-demo-avatar upload-demo-avatar-hidden'

const upload = create('antdwc-upload', element => {
  element.listType = 'picture-card'
  element.showUploadList = false
  element.beforeUpload = file => {
    const valid = file.type === 'image/jpeg' || file.type === 'image/png'
    if (!valid) return false
    const reader = new FileReader()
    reader.onload = () => {
      image.src = String(reader.result)
      image.className = 'upload-demo-avatar'
    }
    reader.readAsDataURL(file)
    return false
  }
})

const trigger = create('button', element => {
  element.type = 'button'
  element.className = 'upload-demo-trigger'
  element.append(image, create('span', child => child.textContent = '+ Upload'))
})
upload.append(trigger)`;

function renderAvatar(): HTMLElement {
  const image = create('img', (element) => {
    element.className = 'upload-demo-avatar upload-demo-avatar-hidden';
    element.alt = 'avatar';
  });
  const output = stateLine('beforeUpload: image/jpeg / image/png, max 2MB');
  const trigger = create('button', (element) => {
    element.type = 'button';
    element.className = 'upload-demo-trigger upload-demo-avatar-trigger';
    element.append(
      image,
      create('span', (text) => {
        text.textContent = '+ Upload';
      }),
    );
  });
  const host = upload((element) => {
    element.listType = 'picture-card';
    element.showUploadList = false;
    element.accept = 'image/jpeg,image/png';
    element.beforeUpload = (file: File) => {
      const validType = file.type === 'image/jpeg' || file.type === 'image/png';
      const validSize = file.size / 1024 / 1024 < 2;
      if (!validType || !validSize) {
        output.textContent = `rejected: ${file.name} (${validType ? 'too large' : 'not jpg/png'})`;
        return false;
      }
      const reader = new FileReader();
      reader.onload = () => {
        image.src = String(reader.result);
        image.className = 'upload-demo-avatar';
        output.textContent = `avatar: ${file.name}`;
      };
      reader.readAsDataURL(file);
      return false;
    };
  });
  host.className = 'upload-demo-avatar-uploader';
  host.append(trigger);
  const body = stack('upload-demo-row');
  body.append(host, output);
  return body;
}

export const avatarUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'avatar',
  title: '用户头像',
  description:
    '`beforeUpload` 校验 JPG/PNG 与 2MB，通过后 FileReader 读出 data URL 替换触发区；图片始终不离开浏览器。',
  code: avatarCode,
  render: renderAvatar,
};

const defaultFileListCode = `const defaultFileList = [
  {uid: '1', name: 'xxx.png', status: 'uploading', percent: 33},
  {uid: '2', name: 'yyy.png', status: 'done'},
  {uid: '3', name: 'zzz.png', status: 'error', response: 'Server Error 500'},
]

const upload = create('antdwc-upload', element => {
  element.defaultFileList = defaultFileList
})
upload.append(create('antdwc-button', element => element.textContent = 'Upload'))`;

function renderDefaultFileList(): HTMLElement {
  const host = upload((element) => {
    element.defaultFileList = fileList(defaultFiles);
    element.append(button('Upload'));
  });
  const body = stack();
  body.append(host, stateLine('defaultFileList: uploading 33% / done / error 500'));
  return body;
}

export const defaultFileListUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'defaultFileList',
  title: '已上传的文件列表',
  description:
    '`defaultFileList` 初始渲染三种状态：上传中 33%、完成、服务端错误 500；列表状态与进度条都由文件模型驱动。',
  code: defaultFileListCode,
  render: renderDefaultFileList,
};

const pictureCardCode = `const gallery = [
  {uid: '-1', name: 'image.png', status: 'done', url: imageUrl},
  {uid: '-xxx', name: 'image.png', status: 'uploading', percent: 50, url: imageUrl},
  {uid: '-5', name: 'image.png', status: 'error'},
]

const upload = create('antdwc-upload', element => {
  element.listType = 'picture-card'
  element.fileList = gallery
  element.beforeUpload = () => false
  element.onPreview = file => console.log('preview', file.name)
})
upload.append(pictureTrigger('Upload'))`;

function gallery(): UploadFileModel[] {
  return [
    {uid: '-1', name: 'image.png', status: 'done', url: landscapeSrc},
    {uid: '-2', name: 'sunset.png', status: 'done', url: sunsetSrc},
    {uid: '-3', name: 'forest.png', status: 'done', url: forestSrc},
    {uid: '-4', name: 'violet.png', status: 'done', url: violetSrc},
    {
      uid: '-xxx',
      name: 'image.png',
      status: 'uploading',
      percent: 50,
      url: landscapeSrc,
    },
    {uid: '-5', name: 'broken.png', status: 'error'},
  ];
}

function renderPictureCard(): HTMLElement {
  const output = stateLine('6/8 files; click a thumbnail for onPreview');
  const host = upload((element) => {
    element.listType = 'picture-card';
    element.fileList = gallery();
    element.onPreview = (file: UploadFileModel) => {
      output.textContent = `preview: ${file.name} (${file.status ?? 'ready'})`;
    };
    element.append(pictureTrigger());
  });
  followFileList(host, output);
  const body = stack();
  body.append(host, output);
  return body;
}

export const pictureCardUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'picture-card',
  title: '照片墙',
  description:
    '`listType="picture-card"` 显示缩略图、上传中遮罩与错误态；`onPreview` 在 WC 下只回传文件模型，预览浮层由页面自己决定。',
  code: pictureCardCode,
  render: renderPictureCard,
};

const pictureCircleCode = `const upload = create('antdwc-upload', element => {
  element.listType = 'picture-circle'
  element.fileList = [
    {uid: '-1', name: 'image.png', status: 'done', url: imageUrl},
    {uid: '-xxx', name: 'image.png', status: 'uploading', percent: 50, url: imageUrl},
    {uid: '-5', name: 'image.png', status: 'error'},
  ]
  element.beforeUpload = () => false
})
upload.append(pictureTrigger('Upload'))`;

function renderPictureCircle(): HTMLElement {
  const output = stateLine('picture-circle: 2 images + 1 error');
  const host = upload((element) => {
    element.listType = 'picture-circle';
    element.fileList = [
      {uid: '-1', name: 'image.png', status: 'done', url: landscapeSrc},
      {
        uid: '-xxx',
        name: 'image.png',
        status: 'uploading',
        percent: 50,
        url: sunsetSrc,
      },
      {uid: '-5', name: 'broken.png', status: 'error'},
    ];
    element.append(pictureTrigger());
  });
  followFileList(host, output);
  const body = stack();
  body.append(host, output);
  return body;
}

export const pictureCircleUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'picture-circle',
  title: '圆形照片墙',
  description:
    '`listType="picture-circle"` 用圆形缩略图替代方形照片墙，上传中/错误状态与 picture-card 一致。',
  code: pictureCircleCode,
  render: renderPictureCircle,
};

const fileListCode = `const list = [{uid: '-1', name: 'xxx.png', status: 'done', url: imageUrl}]

const upload = create('antdwc-upload', element => {
  element.multiple = true
  element.fileList = list
  element.beforeUpload = () => false
})

upload.addEventListener('antdwc-change', event => {
  const next = event.detail.fileList.slice(-2)
  upload.fileList = next
})`;

function renderFileList(): HTMLElement {
  const output = stateLine('controlled fileList: keep the last 2 files');
  const host = upload((element) => {
    element.multiple = true;
    element.fileList = [{uid: '-1', name: 'xxx.png', status: 'done', url: landscapeSrc}];
    element.append(button('Upload'));
  });
  followFileList(host, output, 2);
  const body = stack();
  body.append(host, output);
  return body;
}

export const fileListUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'fileList',
  title: '完全控制的上传列表',
  description:
    '`fileList` 完全受控：每次 `change` 只保留最后两个文件，列表长度可以按业务规则裁剪。',
  code: fileListCode,
  render: renderFileList,
};

const dragCode = `const upload = create('antdwc-upload-dragger', element => {
  element.multiple = true
  element.beforeUpload = () => false
})
upload.append(
  create('p', element => { element.textContent = 'Click or drag files here' }),
  create('p', element => { element.textContent = 'Single or bulk upload' }),
)
upload.addEventListener('antdwc-drop', event => {
  console.log(event.detail)
})`;

function renderDrag(): HTMLElement {
  const output = stateLine('drag area: click, select or drop files');
  const host = dragger((element) => {
    element.multiple = true;
    element.append(
      create('p', (text) => {
        text.className = 'upload-demo-drag-title';
        text.textContent = 'Click or drag file to this area to upload';
      }),
      create('p', (hint) => {
        hint.className = 'upload-demo-drag-hint';
        hint.textContent =
          'Support for a single or bulk upload. Strictly prohibited from uploading company data.';
      }),
    );
  });
  followFileList(host, output);
  host.addEventListener('antdwc-drop', (event) => {
    const detail = (event as CustomEvent).detail as {dataTransfer?: DataTransfer};
    output.textContent = `drop: ${detail.dataTransfer?.files.length ?? 0} file(s)`;
  });
  const body = stack();
  body.append(host, output);
  return body;
}

export const dragUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'drag',
  title: '拖拽上传',
  description:
    '`antdwc-upload-dragger` 把默认插槽变成拖拽区；`multiple` 允许批量选择，`antdwc-drop` 的 detail 带原生 `dataTransfer`。',
  code: dragCode,
  render: renderDrag,
};

const pasteCode = `const upload = create('antdwc-upload', element => {
  element.pastable = true
  element.beforeUpload = () => false
})
upload.append(create('antdwc-button', element => {
  element.textContent = 'Paste or click to upload'
}))

upload.addEventListener('antdwc-change', event => {
  console.log('pasted', event.detail.fileList)
})`;

function renderPaste(): HTMLElement {
  const output = stateLine('pastable: copy a file, then paste anywhere');
  const host = upload((element) => {
    element.pastable = true;
    element.append(button('Paste or click to upload'));
  });
  followFileList(host, output);
  const body = stack();
  body.append(host, output);
  return body;
}

export const pasteUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'paste',
  title: '粘贴上传',
  description:
    '`pastable` 监听页面粘贴事件，剪贴板里的文件直接进入上传列表；这只依赖浏览器 ClipboardEvent，不发起请求。',
  code: pasteCode,
  render: renderPaste,
};
