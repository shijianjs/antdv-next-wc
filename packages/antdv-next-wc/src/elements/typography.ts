import {TypographyParagraph, TypographyText, TypographyTitle, TypographyLink} from 'antdv-next/dist/typography/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcTypographyText: AntdwcElement<typeof TypographyText> = element('antdwc-typography-text', TypographyText);
export const AntdwcTypographyTitle: AntdwcElement<typeof TypographyTitle> = element('antdwc-typography-title', TypographyTitle);
export const AntdwcTypographyParagraph: AntdwcElement<typeof TypographyParagraph> = element('antdwc-typography-paragraph', TypographyParagraph);
export const AntdwcTypographyLink: AntdwcElement<typeof TypographyLink> = element('antdwc-typography-link', TypographyLink);
