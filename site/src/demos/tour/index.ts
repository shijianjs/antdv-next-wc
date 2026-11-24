import type {DemoDefinition} from '../../docs/demo/types';
import {semanticTourDemo} from './_semantic';
import {actionsTourDemo} from './actions-render';
import {basicTourDemo} from './basic';
import {gapTourDemo} from './gap';
import {indicatorTourDemo} from './indicator';
import {maskTourDemo} from './mask';
import {nonModalTourDemo} from './non-modal';
import {placementTourDemo} from './placement';
import {styleClassTourDemo} from './style-class';

export const tourDemos: DemoDefinition[] = [
  basicTourDemo,
  actionsTourDemo,
  gapTourDemo,
  indicatorTourDemo,
  maskTourDemo,
  nonModalTourDemo,
  placementTourDemo,
  styleClassTourDemo,
  semanticTourDemo,
];
