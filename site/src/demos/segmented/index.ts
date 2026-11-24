import type {DemoDefinition} from '../../docs/demo/types';
import {basicSegmentedDemo} from './basic';
import {blockSegmentedDemo} from './block';
import {customSegmentedDemo} from './custom';
import {disabledSegmentedDemo} from './disabled';
import {dynamicSegmentedDemo} from './dynamic';
import {iconOnlySegmentedDemo} from './icon-only';
import {semanticSegmentedDemo} from './_semantic';
import {shapeSegmentedDemo} from './shape';
import {sizeSegmentedDemo} from './size';
import {styleClassSegmentedDemo} from './style-class';
import {verticalSegmentedDemo} from './vertical';
import {withIconSegmentedDemo} from './with-icon';
import {withNameSegmentedDemo} from './with-name';

export const segmentedDemos: DemoDefinition[] = [
  basicSegmentedDemo,
  verticalSegmentedDemo,
  blockSegmentedDemo,
  shapeSegmentedDemo,
  customSegmentedDemo,
  dynamicSegmentedDemo,
  disabledSegmentedDemo,
  sizeSegmentedDemo,
  withIconSegmentedDemo,
  iconOnlySegmentedDemo,
  withNameSegmentedDemo,
  styleClassSegmentedDemo,
  semanticSegmentedDemo,
];
