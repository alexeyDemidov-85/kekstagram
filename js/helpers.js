import { generateUniqueId, getRandomInteger, getRandomElementFromArray } from './utils.js';
import { COUNT_USERS, NAMES, COMMENTS, MIN_COUNT_LIKES, MAX_COUNT_LIKES, MIN_COUNT_COMMENTS, MAX_COUNT_COMMENTS } from './static-data.js';
const getUniqueId = generateUniqueId();
const getPhotoId = generateUniqueId();
const getAvatar = () => `img/avatar-${getRandomInteger(1, COUNT_USERS)}.svg`;
const getName = () => getRandomElementFromArray(NAMES);

const getComment = () => {
  const comment = {
    id: getUniqueId(),
    avatar: getAvatar(),
    message: getRandomElementFromArray(COMMENTS),
    name: getName(),
  };

  return comment;
};

const getComments = (number) => Array.from({ length: number }, getComment);

export const getPhoto = () => {
  const id = getPhotoId();
  return {
    id: id,
    url: `photos/${id}.jpg`,
    description: `Описание фотографии ${id}`,
    likes: getRandomInteger(MIN_COUNT_LIKES, MAX_COUNT_LIKES),
    comments: getComments(getRandomInteger(MIN_COUNT_COMMENTS, MAX_COUNT_COMMENTS)),
  };
};
