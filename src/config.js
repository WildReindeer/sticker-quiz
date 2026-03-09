export const GAME_CONFIG = {
  width: 480,
  height: 854,
  backgroundColor: '#FDFBF7',
  fps: {
    target: 60,
    forceSetTimeOut: true
  }
};

export const CURRENCY = {
  COINS: 'coins',
  KEYS: 'keys',
  HEARTS: 'hearts'
};

export const PACKS = [
  {
    id: 'common',
    name: 'Обычный пак',
    imageKey: 'pack-common',
    stickers: 3,
    common: 70,
    rare: 25,
    legendary: 5,
    price: 100,
    color: 0x4A90D9
  },
  {
    id: 'rare',
    name: 'Редкий пак',
    imageKey: 'pack-rare',
    stickers: 5,
    common: 40,
    rare: 50,
    legendary: 10,
    price: 250,
    color: 0x9B59D9
  },
  {
    id: 'legendary',
    name: 'Легендарный пак',
    imageKey: 'pack-legendary',
    stickers: 7,
    common: 20,
    rare: 50,
    legendary: 30,
    price: 500,
    color: 0xF39C12
  },
  {
    id: 'holiday',
    name: 'Праздничный пак',
    imageKey: 'pack-holiday',
    stickers: 5,
    common: 50,
    rare: 40,
    legendary: 10,
    price: 300,
    color: 0xE74C3C
  },
  {
    id: 'premium',
    name: 'Премиум пак',
    imageKey: 'pack-premium',
    stickers: 10,
    common: 10,
    rare: 40,
    legendary: 50,
    price: 1000,
    color: 0x2C3E50
  },
  {
    id: 'bonus',
    name: 'Космический пак',
    imageKey: 'pack-bonus',
    stickers: 7,
    common: 30,
    rare: 50,
    legendary: 20,
    price: 600,
    color: 0x8E44AD
  }
];

export const STICKER_ALBUMS = [
  { id: 1, name: 'Кино 90-х', stickers: 50 },
  { id: 2, name: 'Музыка', stickers: 50 },
  { id: 3, name: 'Игры', stickers: 50 },
  { id: 4, name: 'Еда', stickers: 50 },
  { id: 5, name: 'Путешествия', stickers: 50 },
  { id: 6, name: 'Праздники', stickers: 50 }
];
