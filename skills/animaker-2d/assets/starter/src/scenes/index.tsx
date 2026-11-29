import type {ComponentType} from 'react';
import {Geometry, MapJourney, Wheel} from './diagram-scenes';
import {Measure, Practice} from './demonstrations';
import {Compare, Courtyard, Ending} from './terrace-scenes';
import type {SceneProps} from './types';

export const scenes: Record<string, ComponentType<SceneProps>> = {
  courtyard: Courtyard,
  compare: Compare,
  measure: Measure,
  geometry: Geometry,
  map: MapJourney,
  wheel: Wheel,
  practice: Practice,
  ending: Ending,
};
