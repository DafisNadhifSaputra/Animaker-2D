import type {ComponentType} from 'react';
import {Geometry, MapJourney, Wheel} from './diagram-scenes';
import {Compare, Courtyard, Ending} from './terrace-scenes';
import type {SceneProps} from './types';

export const scenes: Record<string, ComponentType<SceneProps>> = {
  courtyard: Courtyard,
  compare: Compare,
  geometry: Geometry,
  map: MapJourney,
  wheel: Wheel,
  ending: Ending,
};
