import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {
  button,
  cropSrc,
  fileList,
  followFileList,
  landscapeSrc,
  note,
  pictureTrigger,
  stack,
  stateLine,
  upload,
  violetSrc,
  type UploadFileModel,
} from './shared';
import './upload-demo.css';

const fileTypeCode = `const files = [
  {uid: '-2', name: 'pdf.pdf', status: 'done', url: pdfUrl},
  {uid: '-3', name: 'doc.doc', status: 'done', url: docUrl},
  {uid: '-4', name: 'image.png', status: 'error'},
  {uid: '-5', name: 'pdf.pdf', status: 'error'},
  {uid: '-6', name: 'doc.doc', status: 'error'},
]

const upload = create('antdwc-upload', element => {
  element.listType = 'picture-card'
  element.fileList = files
  element.beforeUpload = () => false
})`;

function renderFileType(): HTMLElement {
  const output = stateLine('default icon: PDF / DOC / image cards');
  const host = upload((element) => {
    element.listType = 'picture-card';
    element.fileList = [
      {
        uid: '-2',
        name: 'pdf.pdf',
        status: 'done',
        url: landscapeSrc,
        thumbUrl: landscapeSrc,
      },
      {
        uid: '-3',
        name: 'doc.doc',
        status: 'done',
        url: violetSrc,
        thumbUrl: violetSrc,
      },
      {uid: '-4', name: 'image.png', status: 'error'},
      {uid: '-5', name: 'pdf.pdf', status: 'error'},
      {uid: '-6', name: 'doc.doc', status: 'error'},
    ];
    element.onPreview = (file: UploadFileModel) => {
      output.textContent = `preview: ${file.name}`;
    };
    element.append(pictureTrigger());
  });
  followFileList(host, output);
  const body = stack();
  body.append(
    host,
    output,
    note('上游用 iconRender 返回 Vue VNode；WC 无法跨边界传 VNode，这里保留默认图标与缩略图。'),
  );
  return body;
}

export const fileTypeUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'file-type',
  title: '自定义显示 icon',
  description:
    'PDF / DOC / 图片按文件类型进入 picture-card 列表；WC 版本不暴露 `iconRender` 的 VNode 返回值，使用默认图标。',
  code: fileTypeCode,
  render: renderFileType,
};

const customActionIconCode = `const upload = create('antdwc-upload', element => {
  element.defaultFileList = [
    {uid: '1', name: 'xxx.png', size: 1234567, status: 'done'},
    {uid: '2', name: 'yyy.png', size: 1234567, status: 'done'},
    {uid: '3', name: 'zzz.png', size: 1234567, status: 'error'},
  ]
  element.showUploadList = {
    showDownloadIcon: true,
    downloadIcon: 'Download',
    showRemoveIcon: true,
  }
})`;

function renderCustomActionIcon(): HTMLElement {
  const host = upload((element) => {
    element.defaultFileList = [
      {
        uid: '1',
        name: 'xxx.png',
        size: 1234567,
        status: 'done',
        url: landscapeSrc,
      },
      {
        uid: '2',
        name: 'yyy.png',
        size: 1234567,
        status: 'done',
        url: violetSrc,
      },
      {
        uid: '3',
        name: 'zzz.png',
        size: 1234567,
        status: 'error',
        response: 'Server Error 500',
        url: landscapeSrc,
      },
    ];
    element.showUploadList = {
      showDownloadIcon: true,
      downloadIcon: 'Download',
      showRemoveIcon: true,
    };
    element.append(button('Upload'));
  });
  const body = stack();
  body.append(
    host,
    stateLine('showUploadList: hover a row for Download / remove, 3 files'),
    note('上游的 extra / removeIcon 是渲染函数，WC 里改用字符串 downloadIcon 与默认删除按钮。'),
  );
  return body;
}

export const customActionIconUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'upload-custom-action-icon',
  title: '自定义交互图标和文件信息',
  description:
    '`showUploadList` 打开下载与删除交互，`downloadIcon` 传字符串；渲染函数型 `extra` / `removeIcon` 不进入 WC 契约。',
  code: customActionIconCode,
  render: renderCustomActionIcon,
};

const dragSortingCode = `const files = [
  {uid: '-1', name: 'image1.png', status: 'done', url: imageUrl},
  {uid: '-2', name: 'image2.png', status: 'done', url: imageUrl},
  {uid: '-3', name: 'image3.png', status: 'done', url: imageUrl},
  {uid: '-4', name: 'image4.png', status: 'done', url: imageUrl},
  {uid: '-5', name: 'image.png', status: 'error'},
]

const upload = create('antdwc-upload', element => {
  element.fileList = files
  element.beforeUpload = () => false
})

const move = delta => {
  const next = [...upload.fileList]
  const index = delta > 0 ? 0 : next.length - 1
  const [item] = next.splice(index, 1)
  next.splice(delta > 0 ? 1 : next.length - 1, 0, item)
  upload.fileList = next
}`;

function renderDragSorting(): HTMLElement {
  const files = fileList([
    {uid: '-1', name: 'image1.png', status: 'done', url: landscapeSrc},
    {uid: '-2', name: 'image2.png', status: 'done', url: violetSrc},
    {uid: '-3', name: 'image3.png', status: 'done', url: landscapeSrc},
    {uid: '-4', name: 'image4.png', status: 'done', url: violetSrc},
    {uid: '-5', name: 'image.png', status: 'error'},
  ]);
  const output = stateLine(`order: ${files.map(file => file.name).join(' / ')}`);
  const host = upload((element) => {
    element.fileList = files;
    element.append(button('Click to Upload'));
  });
  const move = (direction: 'first-down' | 'last-up'): void => {
    const next = [...((host.fileList as UploadFileModel[] | undefined) ?? [])];
    if (next.length < 2) return;
    const from = direction === 'first-down' ? 0 : next.length - 1;
    const to = direction === 'first-down' ? 1 : next.length - 2;
    const [item] = next.splice(from, 1);
    if (item) next.splice(to, 0, item);
    host.fileList = next;
    output.textContent = `order: ${next.map(file => file.name).join(' / ')}`;
  };
  const body = stack();
  body.append(
    host,
    create('div', (row) => {
      row.className = 'upload-demo-actions';
      row.append(
        button('Move first down', () => move('first-down')),
        button('Move last up', () => move('last-up')),
      );
    }),
    output,
    note('上游用 @dnd-kit/vue 拖拽；WC 的 itemRender 无法跨 shadow 传 VNode，这里用显式按钮改 fileList 顺序。'),
  );
  return body;
}

export const dragSortingUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'drag-sorting',
  title: '上传列表拖拽排序',
  description:
    '用两个按钮移动首/尾文件，演示 `fileList` 顺序就是列表顺序；真实拖拽依赖 dnd-kit，未纳入 WC demo。',
  code: dragSortingCode,
  render: renderDragSorting,
};

const cropImageCode = `const result = create('antdwc-image', element => {
  element.width = 120
  element.preview = false
})

const upload = create('antdwc-upload', element => {
  element.listType = 'picture-card'
  element.beforeUpload = file => {
    const reader = new FileReader()
    reader.onload = () => {
      const image = new Image()
      image.onload = () => {
        const size = Math.min(image.naturalWidth, image.naturalHeight)
        const canvas = document.createElement('canvas')
        canvas.width = 160
        canvas.height = 160
        const context = canvas.getContext('2d')
        context.drawImage(
          image,
          (image.naturalWidth - size) / 2,
          (image.naturalHeight - size) / 2,
          size,
          size,
          0,
          0,
          160,
          160,
        )
        result.src = canvas.toDataURL('image/png')
      }
      image.src = String(reader.result)
    }
    reader.readAsDataURL(file)
    return false
  }
})`;

function centerCrop(file: File, result: HTMLElementTagNameMap['antdwc-image'], output: HTMLElement): void {
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const size = Math.min(image.naturalWidth, image.naturalHeight);
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 160;
      const context = canvas.getContext('2d');
      if (!context) return;
      context.drawImage(
        image,
        (image.naturalWidth - size) / 2,
        (image.naturalHeight - size) / 2,
        size,
        size,
        0,
        0,
        160,
        160,
      );
      result.src = canvas.toDataURL('image/png');
      output.textContent = `cropped: ${file.name} -> 160×160`;
    };
    image.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

function renderCropImage(): HTMLElement {
  const output = stateLine('crop: pick an image, a 160×160 center crop appears');
  const result = create('antdwc-image', (element) => {
    element.src = cropSrc;
    element.width = 120;
    element.preview = false;
    element.alt = 'cropped preview';
  });
  const host = upload((element) => {
    element.listType = 'picture-card';
    element.fileList = [{uid: '-1', name: 'image.png', status: 'done', url: cropSrc}];
    element.beforeUpload = (file: File) => {
      if (!file.type.startsWith('image/')) return false;
      centerCrop(file, result, output);
      return false;
    };
    element.append(pictureTrigger('+ Upload'));
  });
  const body = stack();
  body.append(host, result, output, note('上游用 @antdv-next/img-crop 打开裁切弹窗；WC 版本直接做居中方形裁切。'));
  return body;
}

export const cropImageUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'crop-image',
  title: '上传前裁切图片',
  description:
    '`beforeUpload` 读取原图并用 canvas 居中裁成 160×160 方图，结果放在旁边的 `antdwc-image` 里。',
  code: cropImageCode,
  render: renderCropImage,
};

const progressCode = `const upload = create('antdwc-upload', element => {
  element.fileList = [
    {uid: 'p1', name: 'progress.png', status: 'uploading', percent: 62},
    {uid: 'p2', name: 'done.png', status: 'done', url: imageUrl},
  ]
  element.progress = {
    strokeColor: {'0%': '#108ee9', '100%': '#87d068'},
    size: 3,
    format: percent => percent && Number(percent.toFixed(1)) + '%',
  }
  element.beforeUpload = () => false
})`;

function renderProgress(): HTMLElement {
  const host = upload((element) => {
    element.fileList = [
      {
        uid: 'p1',
        name: 'progress.png',
        status: 'uploading',
        percent: 62,
        url: landscapeSrc,
      },
      {uid: 'p2', name: 'done.png', status: 'done', url: violetSrc},
    ];
    element.progress = {
      strokeColor: {'0%': '#108ee9', '100%': '#87d068'},
      size: 3,
      format: (percent?: number) => (percent ? `${Number(percent.toFixed(1))}%` : ''),
    };
    element.append(button('Click to Upload'));
  });
  const body = stack();
  body.append(host, stateLine('progress: 62% with gradient stroke and 3px bar'));
  return body;
}

export const progressUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'customize-progress-bar',
  title: '自定义进度条样式',
  description:
    '`progress` 用 0% → 100% 渐变色、3px 高度和自定义百分比格式；上传中文件显示 62%。',
  code: progressCode,
  render: renderProgress,
};
