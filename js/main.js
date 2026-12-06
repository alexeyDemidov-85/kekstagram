const NAMES = [
  'Иван',
  'Хуан Себастьян',
  'Мария',
  'Кристоф',
  'Виктор',
  'Юлия',
  'Люпита',
  'Вашингтон',
];
const SURNAMES = [
  'да Марья',
  'Верон',
  'Мирабелла',
  'Вальц',
  'Онопко',
  'Топольницкая',
  'Нионго',
  'Ирвинг',
];

const COMMENTS = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const COUNT_PHOTOS = 25;
const MIN_COUNT_LIKES = 15;
const MAX_COUNT_LIKES = 200;
const MIN_COUNT_COMMENTS = 0;
const MAX_COUNT_COMMENTS = 30;
const COUNT_USERS = 6;
// Libraries

const getRandomInteger = (a, b) => {
  const lower = Math.ceil(Math.min(a, b));
  const upper = Math.floor(Math.max(a, b));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};

const getRandomElementFromArray = (array) => array[getRandomInteger(0, array.length - 1)];

const generateUniqueId = () => {
  let uniqueId = 0;

  return function () {
    uniqueId++;
    return uniqueId;
  };
};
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

// DATA
const getPhoto = () => {
  const id = getPhotoId();
  return {
    id: id,
    url: `photos/${id}.jpg`,
    description: `Описание фотографии ${id}`,
    likes: getRandomInteger(MIN_COUNT_LIKES, MAX_COUNT_LIKES),
    comments: getComments(getRandomInteger(MIN_COUNT_COMMENTS, MAX_COUNT_COMMENTS)),
  };
};

const getPhotos = Array.from({length: COUNT_PHOTOS}, getPhoto);

console.log(getPhotos);
