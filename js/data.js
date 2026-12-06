import {COUNT_PHOTOS} from './static-data.js';
import { getPhoto } from './helpers.js';

const createPhotos = function () {
  return Array.from({length: COUNT_PHOTOS}, getPhoto);
};

export { createPhotos };
