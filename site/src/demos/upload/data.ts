import {Upload} from 'antdv-next';
import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {
  button,
  followFileList,
  formRow,
  landscapeSrc,
  note,
  stack,
  stateLine,
  upload,
  videoSrc,
  type UploadFileModel,
} from './shared';
import './upload-demo.css';

const directoryCode = `const upload = create('antdwc-upload', element => {
  element.directory = true
  element.beforeUpload = () => false
})
upload.append(create('antdwc-button', element => {
  element.textContent = 'Upload Directory'
}))

upload.addEventListener('antdwc-change', event => {
  const file = event.detail.file.originFileObj
  console.log(file.webkitRelativePath)
})`;

function renderDirectory(): HTMLElement {
  const output = stateLine('directory: select a folder, files keep webkitRelativePath');
  const host = upload((element) => {
    element.directory = true;
    element.multiple = true;
    element.append(button('Upload Directory'));
  });
  followFileList(host, output);
  host.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail as {file?: File; fileList?: UploadFileModel[]};
    const path = (detail.file as File & {webkitRelativePath?: string})?.webkitRelativePath;
    output.textContent = `directory: ${detail.fileList?.length ?? 0} file(s)${
      path ? `, first path ${path}` : ''
    }`;
  });
  const body = stack();
  body.append(host, output, note('浏览器选择文件夹时，每个文件自带相对路径。'));
  return body;
}

export const directoryUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'directory',
  title: '文件夹上传',
  description:
    '`directory` 让文件选择器选择整个文件夹；`detail.file.webkitRelativePath` 保留文件在目录里的相对位置。',
  code: directoryCode,
  render: renderDirectory,
};

const manuallyCode = `const fileList = []
const upload = create('antdwc-upload', element => {
  element.beforeUpload = file => {
    fileList.push(file)
    element.fileList = fileList
    return false
  }
})
upload.append(create('antdwc-button', element => element.textContent = 'Select File'))

const start = create('antdwc-button', element => {
  element.type = 'primary'
  element.disabled = true
})
start.addEventListener('click', () => {
  console.log('start upload', fileList)
})`;

function renderManually(): HTMLElement {
  const output = stateLine('selected: 0 file(s)');
  const start = button(
    'Start Upload',
    () => {
      const count = (host.fileList as UploadFileModel[] | undefined)?.length ?? 0;
      host.fileList = ((host.fileList as UploadFileModel[] | undefined) ?? []).map((file) => ({
        ...file,
        status: 'done',
        percent: 100,
      }));
      start.loading = false;
      output.textContent = `uploaded: ${count} file(s) locally (no request)`;
    },
    'primary',
  );
  start.disabled = true;
  const host = upload((element) => {
    element.fileList = [];
    element.append(button('Select File'));
    element.onRemove = (file: UploadFileModel) => {
      const next = ((element.fileList as UploadFileModel[] | undefined) ?? []).filter(
        (item) => item.uid !== file.uid,
      );
      element.fileList = next;
      start.disabled = next.length === 0;
      output.textContent = `selected: ${next.length} file(s)`;
    };
  });
  host.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail as {fileList?: UploadFileModel[]};
    const next = detail.fileList ?? [];
    host.fileList = next;
    start.disabled = next.length === 0;
    output.textContent = `selected: ${next.length} file(s), click Start Upload`;
  });
  const body = stack();
  body.append(host, start, output, note('Start Upload 只把本地文件标记完成，不访问网络。'));
  return body;
}

export const manuallyUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'upload-manually',
  title: '手动上传',
  description:
    '`beforeUpload` 返回 `false` 时文件只进入列表；Start Upload 由页面决定何时提交，这里用本地完成态替代真实请求。',
  code: manuallyCode,
  render: renderManually,
};

const pngOnlyCode = `const beforeUpload = file => {
  const isPng = file.type === 'image/png'
  return isPng ? false : Upload.LIST_IGNORE
}

const upload = create('antdwc-upload', element => {
  element.beforeUpload = beforeUpload
})
upload.append(create('antdwc-button', element => {
  element.textContent = 'Upload png only'
}))`;

function renderPngOnly(): HTMLElement {
  const output = stateLine('png only: non-png files are rejected and stay out of the list');
  const host = upload((element) => {
    element.accept = 'image/png';
    element.beforeUpload = (file: File) => {
      if (file.type === 'image/png') return false;
      output.textContent = `rejected: ${file.name} is not a png file`;
      return Upload.LIST_IGNORE;
    };
    element.append(button('Upload png only'));
  });
  followFileList(host, output);
  const body = stack();
  body.append(host, output);
  return body;
}

export const pngOnlyUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'upload-png-only',
  title: '只上传 png 图片',
  description:
    '`beforeUpload` 对非 PNG 返回 `Upload.LIST_IGNORE`，文件既不上传也不进入列表；PNG 返回 `false` 只保留在本地列表。',
  code: pngOnlyCode,
  render: renderPngOnly,
};

const pictureStyleCode = `const defaultFileList = [
  {uid: '0', name: 'xxx.png', status: 'uploading', percent: 33},
  {uid: '-1', name: 'yyy.png', status: 'done', url: imageUrl, thumbUrl: imageUrl},
  {uid: '-2', name: 'zzz.png', status: 'error'},
]

const upload = create('antdwc-upload', element => {
  element.listType = 'picture'
  element.defaultFileList = defaultFileList
})`;

function renderPictureStyle(): HTMLElement {
  const host = upload((element) => {
    element.listType = 'picture';
    element.defaultFileList = [
      {uid: '0', name: 'xxx.png', status: 'uploading', percent: 33},
      {
        uid: '-1',
        name: 'yyy.png',
        status: 'done',
        url: landscapeSrc,
        thumbUrl: landscapeSrc,
      },
      {uid: '-2', name: 'zzz.png', status: 'error'},
    ];
    element.append(button('Upload', undefined, 'primary'));
  });
  const body = stack();
  body.append(host, stateLine('picture list: uploading / thumbUrl / error'));
  return body;
}

export const pictureStyleUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'picture-style',
  title: '图片列表样式',
  description:
    '`listType="picture"` 列表模式显示 40px 缩略图；`thumbUrl` 可在本地没有原图时单独提供缩略图。',
  code: pictureStyleCode,
  render: renderPictureStyle,
};

const previewFileCode = `const upload = create('antdwc-upload', element => {
  element.listType = 'picture'
  element.fileList = [
    {uid: 'v1', name: 'video.mp4', status: 'done', url: videoUrl},
  ]
  element.isImageUrl = () => true
  element.previewFile = () => Promise.resolve(videoThumb)
})
upload.append(create('antdwc-button', element => {
  element.textContent = 'Upload'
}))`;

function renderPreviewFile(): HTMLElement {
  const output = stateLine('previewFile: video.mp4 uses a local poster');
  const host = upload((element) => {
    element.listType = 'picture';
    element.fileList = [{uid: 'v1', name: 'video.mp4', status: 'done', url: videoSrc}];
    element.isImageUrl = () => true;
    element.previewFile = () => Promise.resolve(videoSrc);
    element.onPreview = (file: UploadFileModel) => {
      output.textContent = `preview: ${file.name} -> local poster`;
    };
    element.append(button('Upload'));
  });
  const body = stack();
  body.append(host, output, note('上游用远端 JSON 服务取缩略图；这里改成本地 data URL。'));
  return body;
}

export const previewFileUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'preview-file',
  title: '自定义预览',
  description:
    '`previewFile` 为视频等非图片文件返回缩略图 Promise；`isImageUrl` 强制按图片样式展示。',
  code: previewFileCode,
  render: renderPreviewFile,
};

const maxCountCode = `const one = create('antdwc-upload', element => {
  element.listType = 'picture'
  element.maxCount = 1
  element.beforeUpload = () => false
})

const three = create('antdwc-upload', element => {
  element.listType = 'picture'
  element.maxCount = 3
  element.multiple = true
  element.beforeUpload = () => false
})`;

function renderMaxCount(): HTMLElement {
  const firstState = stateLine('maxCount 1: new file replaces the current one');
  const first = upload((element) => {
    element.listType = 'picture';
    element.maxCount = 1;
    element.append(button('Upload (Max: 1)'));
  });
  followFileList(first, firstState);
  const secondState = stateLine('maxCount 3: multiple selection capped at three');
  const second = upload((element) => {
    element.listType = 'picture';
    element.maxCount = 3;
    element.multiple = true;
    element.append(button('Upload (Max: 3)'));
  });
  followFileList(second, secondState);
  const body = stack();
  body.append(first, firstState, second, secondState);
  return body;
}

export const maxCountUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'max-count',
  title: '限制数量',
  description:
    '`maxCount` 在组件内部裁剪列表；`1` 时新文件替换旧文件，`3` 时多选最多保留三个。',
  code: maxCountCode,
  render: renderMaxCount,
};

const transformFileCode = `const upload = create('antdwc-upload', element => {
  element.listType = 'picture'
  element.beforeUpload = file => {
    const reader = new FileReader()
    reader.onload = () => {
      const image = new Image()
      image.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        const context = canvas.getContext('2d')
        context.drawImage(image, 0, 0)
        context.fillStyle = 'red'
        context.font = '33px Arial'
        context.fillText('Antdv Next', 20, 20)
        result.src = canvas.toDataURL('image/png')
      }
      image.src = String(reader.result)
    }
    reader.readAsDataURL(file)
    return false
  }
})`;

function watermark(file: File): Promise<string | null> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext('2d');
        if (!context) {
          resolve(null);
          return;
        }
        context.drawImage(image, 0, 0);
        context.fillStyle = 'red';
        context.textBaseline = 'middle';
        context.font = '33px Arial';
        context.fillText('Antdv Next', 20, 20);
        resolve(canvas.toDataURL('image/png'));
      };
      image.onerror = () => resolve(null);
      image.src = String(reader.result);
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

function renderTransformFile(): HTMLElement {
  const output = stateLine('transformFile: pick an image, canvas adds an Antdv Next watermark');
  const result = create('antdwc-image', (element) => {
    element.src = landscapeSrc;
    element.width = 160;
    element.preview = {mask: 'watermarked preview'};
    element.alt = 'watermarked preview';
  });
  const host = upload((element) => {
    element.listType = 'picture';
    element.beforeUpload = (file: File) => {
      output.textContent = `transforming: ${file.name}`;
      watermark(file).then((dataUrl) => {
        if (dataUrl) result.src = dataUrl;
        output.textContent = `transformed: ${file.name} (watermark added, kept local)`;
      });
      return false;
    };
    element.append(button('Upload'));
  });
  followFileList(host, output);
  host.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail as {file?: File};
    if (detail.file) {
      output.textContent = `transformed: ${detail.file.name} (watermark added, kept local)`;
    }
  });
  const body = stack();
  body.append(host, result, output);
  return body;
}

export const transformFileUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'transform-file',
  title: '上传前转换文件',
  description:
    '`beforeUpload` 读取图片到 canvas，在左上角写红色 `Antdv Next` 水印；WC 版本转换后返回 `false`，只更新本地列表。',
  code: transformFileCode,
  render: renderTransformFile,
};

const aliyunCode = `const form = create('antdwc-form', element => {
  element.labelCol = {span: 4}
})

const oss = {
  dir: 'user-dir/',
  expire: String(Date.now() + 60_000),
  host: 'https://example.invalid/oss',
  accessId: 'mock-access-id',
  policy: 'mock-policy',
  signature: 'mock-signature',
}

const upload = create('antdwc-upload', element => {
  element.name = 'file'
  element.data = file => ({key: file.url, OSSAccessKeyId: oss.accessId})
  element.beforeUpload = file => {
    const suffix = file.name.slice(file.name.lastIndexOf('.'))
    file.url = oss.dir + Date.now() + suffix
    return false
  }
})
form.append(create('antdwc-form-item', item => {
  item.label = 'Photos'
  item.append(upload)
}))`;

function renderAliyun(): HTMLElement {
  const output = stateLine('OSS metadata is mocked; no network request is sent');
  const host = upload((element) => {
    element.name = 'file';
    element.data = (file: UploadFileModel) => ({
      key: file.url,
      OSSAccessKeyId: 'mock-access-id',
      policy: 'mock-policy',
      Signature: 'mock-signature',
    });
    element.beforeUpload = (file: File & {url?: string}) => {
      const suffix = file.name.slice(file.name.lastIndexOf('.'));
      file.url = `user-dir/${Date.now()}${suffix}`;
      output.textContent = `oss key: ${file.url}`;
      return false;
    };
    element.append(button('Click to Upload'));
  });
  followFileList(host, output);
  const form = create('antdwc-form', (element) => {
    element.labelCol = {span: 4};
    element.append(formRow('Photos', host));
  });
  const body = stack();
  body.append(form, output, note('用 mock OSS 字段展示 data / beforeUpload 契约，不向真实 bucket 提交。'));
  return body;
}

export const aliyunUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'upload-with-aliyun-oss',
  title: '阿里云 OSS',
  description:
    '表单里的 `name` + `data` + `beforeUpload` 模拟 OSS 直传：上传前生成对象键并带上 policy 字段，本 demo 不发出请求。',
  code: aliyunCode,
  render: renderAliyun,
};
