import {basicDemo} from './basic';
import {colorVariantDemo} from './color-variant';
import {disabledDemo} from './disabled';
import {sizeDemo} from './size';
import type {DemoDefinition} from '../../docs/demo/types';

export const buttonDemos: DemoDefinition[] = [
  basicDemo,
  colorVariantDemo,
  sizeDemo,
  disabledDemo,
];
