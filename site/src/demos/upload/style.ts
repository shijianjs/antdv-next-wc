import type {DemoDefinition} from '../../docs/demo/types';
import {
  button,
  defaultFiles,
  fileList,
  followFileList,
  landscapeSrc,
  note,
  stack,
  stateLine,
  sunsetSrc,
  upload,
  violetSrc,
} from './shared';
import './upload-demo.css';

const styleClassCode = `const styles = {
  item: {borderRadius: 2, backgroundColor: 'rgba(5,5,5,0.06)', height: '30px'},
}

const single = create('antdwc-upload', element => {
  element.className = 'upload-demo-root'
  element.defaultFileList = files
  element.styles = styles
  element.beforeUpload = () => false
})

const multiple = create('antdwc-upload', element => {
  element.className = 'upload-demo-root'
  element.multiple = true
  element.styles = info => info.props.multiple
    ? {root: {border: '1px solid #5459AC'}, ...styles}
    : {}
})`;

function renderStyleClass(): HTMLElement {
  const singleState = stateLine('styles object: grey 30px rows');
  const single = upload((element) => {
    element.className = 'upload-demo-root';
    element.defaultFileList = fileList(defaultFiles);
    element.styles = {
      item: {borderRadius: 2, backgroundColor: 'rgba(5,5,5,0.06)', height: '30px'},
    };
    element.append(button('Upload'));
  });
  followFileList(single, singleState);

  const multipleState = stateLine('styles function: multiple adds a purple border');
  const multiple = upload((element) => {
    element.className = 'upload-demo-root';
    element.multiple = true;
    element.defaultFileList = fileList(defaultFiles);
    element.styles = (info: {props: {multiple?: boolean}}) =>
      info.props.multiple
        ? {
            root: {border: '1px solid #5459AC'},
            item: {borderRadius: 2, backgroundColor: 'rgba(5,5,5,0.06)', height: '30px'},
          }
        : {};
    element.append(button('Upload'));
  });
  followFileList(multiple, multipleState);

  const body = stack();
  body.append(
    single,
    singleState,
    multiple,
    multipleState,
    note('`classes.root` 落在 shadow 内；页面要给宿主加 class，CSS 作用在元素边界上。'),
  );
  return body;
}

export const styleClassUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description:
    '`styles` 既接受对象也接受函数：对象统一 30px 灰底行，multiple 时函数再加紫色边框；宿主 class 负责外层留白。',
  code: styleClassCode,
  render: renderStyleClass,
};

const componentTokenCode = `const upload = create('antdwc-upload', element => {
  element.defaultFileList = [
    {uid: '1', name: 'xxx.png', status: 'uploading', percent: 33},
    {uid: '2', name: 'yyy.png', status: 'done', url: imageUrl},
    {uid: '3', name: 'zzz.png', status: 'error'},
  ]
  element.styles = {item: {color: '#d4b106'}}
  element.beforeUpload = () => false
})`;

function renderComponentToken(): HTMLElement {
  const host = upload((element) => {
    element.defaultFileList = [
      {uid: '1', name: 'xxx.png', status: 'uploading', percent: 33},
      {uid: '2', name: 'yyy.png', status: 'done', url: landscapeSrc},
      {uid: '3', name: 'zzz.png', status: 'error', url: violetSrc},
    ];
    element.styles = {item: {color: '#d4b106'}};
    element.append(button('Upload'));
  });
  const body = stack();
  body.append(
    host,
    stateLine('component token: yellow action text approximated with item styles'),
    note('ConfigProvider 的 Upload.token.actionsColor 未暴露到 WC；这里用 semantic item style 表达。'),
  );
  return body;
}

export const componentTokenUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: 'component-token',
  title: '组件 Token',
  description:
    '上游通过 `ConfigProvider` 改 `Upload.actionsColor`；WC 没有主题上下文，改用 `styles.item` 给操作文本染色。',
  code: componentTokenCode,
  render: renderComponentToken,
};

const semanticCode = `const upload = create('antdwc-upload', element => {
  element.defaultFileList = [
    {uid: '1', name: 'xxx.png', status: 'uploading', percent: 33},
    {uid: '2', name: 'yyy.png', status: 'done', url: imageUrl},
    {uid: '3', name: 'zzz.png', status: 'error'},
  ]
  element.classes = {
    root: 'upload-semantic-root',
    list: 'upload-semantic-list',
    item: 'upload-semantic-item',
  }
})`;

function renderSemantic(): HTMLElement {
  const host = upload((element) => {
    element.defaultFileList = [
      {uid: '1', name: 'xxx.png', status: 'uploading', percent: 33, url: landscapeSrc},
      {uid: '2', name: 'yyy.png', status: 'done', url: sunsetSrc},
      {uid: '3', name: 'zzz.png', status: 'error', url: violetSrc},
    ];
    element.classes = {
      root: 'upload-semantic-root',
      list: 'upload-semantic-list',
      item: 'upload-semantic-item',
    };
    element.append(button('Upload'));
  });
  host.className = 'upload-demo-semantic';
  const body = stack();
  body.append(
    host,
    stateLine('semantic classes: root / list / item inside the shadow root'),
    note('在 shadow 内用 classes 标注三段结构；外层样式作用不到，只用于检查语义钩子。'),
  );
  return body;
}

export const semanticUploadDemo: DemoDefinition = {
  component: 'upload',
  slug: '_semantic',
  title: '语义结构',
  description:
    '`classes` 把 `upload-semantic-root` / `list` / `item` 挂到 shadow 内的三段结构，供主题或调试定位。',
  code: semanticCode,
  render: renderSemantic,
};
