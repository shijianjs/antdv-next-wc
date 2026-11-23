import QRCode from 'antdv-next/dist/qrcode/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcQrcode: AntdwcElement<typeof QRCode> = element('antdwc-qrcode', QRCode, {slots: []});
