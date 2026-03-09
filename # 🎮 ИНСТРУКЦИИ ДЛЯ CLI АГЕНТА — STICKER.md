# 🎮 ИНСТРУКЦИИ ДЛЯ CLI АГЕНТА — STICKER QUIZ

Отлично! Теперь я могу давать тебе структурированные команды для реализации в CLI. Вот полный план разработки игры.

---

## 📁 СТРУКТУРА ПРОЕКТА

```
sticker-quiz/
├── public/
│   └── assets/
│       ├── packs/           # 6 паков наклеек
│       ├── ui/              # Кнопки, иконки
│       ├── stickers/        # Наклейки для альбомов
│       └── audio/           # Звуки, музыка
├── src/
│   ├── scenes/
│   │   ├── BootScene.js
│   │   ├── MenuScene.js
│   │   ├── QuizScene.js
│   │   ├── ShopScene.js
│   │   ├── AlbumScene.js
│   │   └── ProfileScene.js
│   ├── components/
│   │   ├── PackCard.js
│   │   ├── StickerSlot.js
│   │   └── CurrencyBar.js
│   ├── managers/
│   │   ├── GameManager.js
│   │   ├── SaveManager.js
│   │   └── AdManager.js
│   ├── data/
│   │   ├── questions.json
│   │   ├── stickers.json
│   │   └── packs.json
│   ├── main.js
│   └── config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 ЗАДАЧИ ДЛЯ CLI АГЕНТА

### 🔹 ЗАДАЧА 1: ИНИЦИАЛИЗАЦИЯ ПРОЕКТА

```bash
# 1. Создать структуру папок
mkdir -p public/assets/{packs,ui,stickers,audio}
mkdir -p src/{scenes,components,managers,data}

# 2. Установить зависимости
npm install phaser
npm install -D vite

# 3. Инициализировать Git (если ещё не сделано)
git init
git add .
git commit -m "🎮 Initial project structure"
```

---

### 🔹 ЗАДАЧА 2: СОЗДАНИЕ БАЗОВЫХ СЦЕН

**Файл: `src/scenes/MenuScene.js`**

```javascript
import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    const { width, height } = this.scale;
    const centerX = width / 2;

    // Заголовок
    this.add.text(centerX, 150, 'ВИКТОРИНА\n+ НАКЛЕЙКИ', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '48px',
      color: '#E74C3C',
      align: 'center',
      lineSpacing: 10
    }).setOrigin(0.5).setStroke('#000000', 4);

    // Кнопка ИГРАТЬ
    const playBtn = this.add.rectangle(centerX, 350, 280, 70, 0x27AE60)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);
    
    this.add.text(centerX, 350, '🎮 ИГРАТЬ', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '28px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    playBtn.on('pointerover', () => playBtn.setFillStyle(0x2ECC71));
    playBtn.on('pointerout', () => playBtn.setFillStyle(0x27AE60));
    playBtn.on('pointerdown', () => this.scene.start('QuizScene'));

    // Кнопка АЛЬБОМ
    const albumBtn = this.add.rectangle(centerX, 440, 240, 55, 0x4A90D9)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);
    
    this.add.text(centerX, 440, '📒 АЛЬБОМ', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '22px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    albumBtn.on('pointerover', () => albumBtn.setFillStyle(0x5BA0E0));
    albumBtn.on('pointerout', () => albumBtn.setFillStyle(0x4A90D9));
    albumBtn.on('pointerdown', () => this.scene.start('AlbumScene'));

    // Кнопка МАГАЗИН
    const shopBtn = this.add.rectangle(centerX, 510, 240, 55, 0x9B59D9)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);
    
    this.add.text(centerX, 510, '🏪 МАГАЗИН', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '22px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    shopBtn.on('pointerover', () => shopBtn.setFillStyle(0xA96AE0));
    shopBtn.on('pointerout', () => shopBtn.setFillStyle(0x9B59D9));
    shopBtn.on('pointerdown', () => this.scene.start('ShopScene'));

    // Кнопка ПРОФИЛЬ
    const profileBtn = this.add.rectangle(centerX, 580, 240, 55, 0xBDC3C7)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);
    
    this.add.text(centerX, 580, '👤 ПРОФИЛЬ', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '22px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    profileBtn.on('pointerover', () => profileBtn.setFillStyle(0xCED4D9));
    profileBtn.on('pointerout', () => profileBtn.setFillStyle(0xBDC3C7));
    profileBtn.on('pointerdown', () => this.scene.start('ProfileScene'));
  }
}
```

---

### 🔹 ЗАДАЧА 3: КОНФИГУРАЦИЯ ИГРЫ

**Файл: `src/config.js`**

```javascript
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
```

---

### 🔹 ЗАДАЧА 4: МЕНЕДЖЕР СОХРАНЕНИЙ

**Файл: `src/managers/SaveManager.js`**

```javascript
export class SaveManager {
  constructor(scene) {
    this.scene = scene;
    this.data = {
      coins: 500,
      keys: 5,
      hearts: 10,
      stickers: [],
      albums: {},
      stats: {
        gamesPlayed: 0,
        correctAnswers: 0,
        totalAnswers: 0
      }
    };
  }

  async load() {
    // Приоритет: Яндекс SDK > localStorage
    if (window.YaGames && window.ysdk) {
      try {
        const player = window.ysdk.getPlayer();
        const savedData = await player.getData();
        if (savedData && Object.keys(savedData).length > 0) {
          this.data = { ...this.data, ...savedData };
          console.log('✅ Загрузка из Яндекс Облака');
          return;
        }
      } catch (e) {
        console.warn('⚠️ Яндекс SDK не доступен, используем localStorage');
      }
    }

    // Fallback на localStorage
    const saved = localStorage.getItem('stickerQuizSave');
    if (saved) {
      this.data = JSON.parse(saved);
      console.log('✅ Загрузка из localStorage');
    }
  }

  async save() {
    if (window.YaGames && window.ysdk) {
      try {
        const player = window.ysdk.getPlayer();
        await player.setData(this.data);
        console.log('✅ Сохранение в Яндекс Облако');
        return;
      } catch (e) {
        console.warn('⚠️ Яндекс SDK не доступен');
      }
    }

    // Fallback на localStorage
    localStorage.setItem('stickerQuizSave', JSON.stringify(this.data));
    console.log('✅ Сохранение в localStorage');
  }

  addSticker(sticker) {
    const exists = this.data.stickers.find(s => s.id === sticker.id);
    if (!exists) {
      this.data.stickers.push(sticker);
      this.save();
      return true; // Новая наклейка
    }
    return false; // Дубликат
  }

  spendKeys(amount) {
    if (this.data.keys >= amount) {
      this.data.keys -= amount;
      this.save();
      return true;
    }
    return false;
  }

  addCoins(amount) {
    this.data.coins += amount;
    this.save();
  }
}
```

---

### 🔹 ЗАДАЧА 5: СЦЕНА МАГАЗИНА

**Файл: `src/scenes/ShopScene.js`**

```javascript
import Phaser from 'phaser';
import { PACKS } from '../config';
import { SaveManager } from '../managers/SaveManager';

export default class ShopScene extends Phaser.Scene {
  constructor() {
    super('ShopScene');
  }

  preload() {
    // Загрузка изображений паков
    this.load.image('pack-common', 'assets/packs/pack_common.png');
    this.load.image('pack-rare', 'assets/packs/pack_rare.png');
    this.load.image('pack-legendary', 'assets/packs/pack_legendary.png');
    this.load.image('pack-holiday', 'assets/packs/pack_holiday.png');
    this.load.image('pack-premium', 'assets/packs/pack_premium.png');
    this.load.image('pack-bonus', 'assets/packs/pack_bonus.png');
  }

  async create() {
    const { width } = this.scale;
    this.saveManager = new SaveManager(this);
    await this.saveManager.load();

    // Заголовок
    this.add.text(width / 2, 60, '🏪 МАГАЗИН', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '32px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    // Кнопка Назад
    const backBtn = this.add.text(30, 60, '← Назад', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '18px',
      color: '#7F8C8D'
    }).setInteractive({ useHandCursor: true });
    
    backBtn.on('pointerdown', () => this.scene.start('MenuScene'));

    // Валюта игрока
    this.currencyText = this.add.text(width / 2, 110, 
      `🪙 ${this.saveManager.data.coins}  🔑 ${this.saveManager.data.keys}  ❤️ ${this.saveManager.data.hearts}`, 
      {
        fontFamily: '"Russo One", sans-serif',
        fontSize: '20px',
        color: '#2C3E50'
      }
    ).setOrigin(0.5);

    // Список паков (скролл)
    const startY = 160;
    const spacing = 150;

    PACKS.forEach((pack, index) => {
      this.createPackCard(width / 2, startY + (index * spacing), pack);
    });

    // Секция бесплатных наград
    this.add.text(width / 2, startY + (PACKS.length * spacing) + 30, '🎁 Бесплатные награды', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '18px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    const dailyBtn = this.add.rectangle(width / 2 - 90, startY + (PACKS.length * spacing) + 80, 160, 50, 0x27AE60)
      .setInteractive({ useHandCursor: true });
    
    this.add.text(width / 2 - 90, startY + (PACKS.length * spacing) + 80, '📅 Ежедневно', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '16px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    dailyBtn.on('pointerdown', () => {
      this.showDailyReward();
    });

    const adBtn = this.add.rectangle(width / 2 + 90, startY + (PACKS.length * spacing) + 80, 160, 50, 0x3498DB)
      .setInteractive({ useHandCursor: true });
    
    this.add.text(width / 2 + 90, startY + (PACKS.length * spacing) + 80, '📺 Реклама', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '16px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    adBtn.on('pointerdown', () => {
      this.showAdReward();
    });
  }

  createPackCard(x, y, packData) {
    const card = this.add.container(x, y);

    // Фон карточки
    const bg = this.add.rectangle(0, 0, 340, 130, 0xFFFFFF)
      .setStrokeStyle(3, packData.color)
      .setOrigin(0.5)
      .setShadow(0, 4, 0, 0.1);

    // Изображение пака
    const packImage = this.add.image(-140, 0, packData.imageKey)
      .setDisplaySize(110, 110)
      .setOrigin(0.5);

    // Название
    const title = this.add.text(-60, -45, packData.name, {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '18px',
      color: packData.color
    }).setOrigin(0, 0.5);

    // Количество наклеек
    const stickers = this.add.text(-60, -15, `📦 ${packData.stickers} наклеек`, {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '14px',
      color: '#2D3436'
    }).setOrigin(0, 0.5);

    // Шансы
    const chances = this.add.text(-60, 5, 
      `🟤 ${packData.common}% | ⚪ ${packData.rare}% | 🟡 ${packData.legendary}%`, 
      {
        fontFamily: '"Montserrat", sans-serif',
        fontSize: '11px',
        color: '#636E72'
      }
    ).setOrigin(0, 0.5);

    // Цена
    const price = this.add.text(-60, 35, `🔑 ${packData.price}`, {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '24px',
      color: '#F39C12'
    }).setOrigin(0, 0.5);

    // Кнопка купить
    const buyButton = this.add.rectangle(140, 35, 110, 45, packData.color)
      .setInteractive({ useHandCursor: true })
      .setOrigin(1, 0.5);

    const buyText = this.add.text(140, 35, 'КУПИТЬ', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '14px',
      color: '#FFFFFF'
    }).setOrigin(1, 0.5);

    // Обработчики
    buyButton.on('pointerover', () => buyButton.setFillStyle(packData.color * 1.2));
    buyButton.on('pointerout', () => buyButton.setFillStyle(packData.color));
    buyButton.on('pointerdown', () => this.buyPack(packData));

    card.add([bg, packImage, title, stickers, chances, price, buyButton, buyText]);
  }

  buyPack(packData) {
    if (this.saveManager.spendKeys(packData.price)) {
      // Открытие пака
      this.openPack(packData);
      this.updateCurrency();
    } else {
      this.showNoKeysDialog();
    }
  }

  openPack(packData) {
    // Логика открытия пака (рандом наклеек)
    console.log(`🎁 Открыт пак: ${packData.name}`);
    
    // Тут будет логика генерации наклеек
    this.scene.launch('PackOpeningScene', { pack: packData });
  }

  showNoKeysDialog() {
    const dialog = this.add.rectangle(240, 427, 400, 200, 0x000000, 0.8)
      .setOrigin(0.5);
    
    this.add.text(240, 380, '❌ Недостаточно ключей!', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '20px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    this.add.text(240, 440, 'Посмотри рекламу или купи в магазине', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '14px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    const closeBtn = this.add.rectangle(240, 500, 120, 40, 0xE74C3C)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);
    
    this.add.text(240, 500, 'OK', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '18px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    closeBtn.on('pointerdown', () => dialog.destroy());
  }

  showDailyReward() {
    this.saveManager.addKeys(1);
    this.updateCurrency();
    alert('🎁 +1 ключ получен!');
  }

  showAdReward() {
    // Тут будет интегра Яндекс Рекламы
    alert('📺 Реклама будет показана здесь');
  }

  updateCurrency() {
    this.currencyText.setText(
      `🪙 ${this.saveManager.data.coins}  🔑 ${this.saveManager.data.keys}  ❤️ ${this.saveManager.data.hearts}`
    );
  }
}
```

---

### 🔹 ЗАДАЧА 6: ГЛАВНЫЙ ФАЙЛ

**Файл: `src/main.js`**

```javascript
import Phaser from 'phaser';
import { GAME_CONFIG } from './config';
import MenuScene from './scenes/MenuScene';
import QuizScene from './scenes/QuizScene';
import ShopScene from './scenes/ShopScene';
import AlbumScene from './scenes/AlbumScene';
import ProfileScene from './scenes/ProfileScene';

// Инициализация Яндекс SDK
async function initYandexSDK() {
  return new Promise((resolve) => {
    if (window.YaGames) {
      YaGames.init().then(ysdk => {
        window.ysdk = ysdk;
        console.log('✅ Яндекс SDK инициализирован');
        resolve(ysdk);
      });
    } else {
      console.warn('⚠️ Яндекс SDK не найден');
      resolve(null);
    }
  });
}

// Конфигурация Phaser
const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: GAME_CONFIG.width,
  height: GAME_CONFIG.height,
  backgroundColor: GAME_CONFIG.backgroundColor,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [MenuScene, QuizScene, ShopScene, AlbumScene, ProfileScene]
};

// Запуск игры
async function startGame() {
  await initYandexSDK();
  const game = new Phaser.Game(config);
  console.log('🎮 Игра запущена!');
}

startGame();
```

---

## 📋 ЧЕК-ЛИСТ ЗАДАЧ

| Задача | Приоритет | Статус |
|--------|-----------|--------|
| Создать структуру папок | 🔴 Высокий | ⬜ |
| Настроить config.js | 🔴 Высокий | ⬜ |
| Реализовать MenuScene | 🔴 Высокий | ⬜ |
| Реализовать ShopScene | 🔴 Высокий | ⬜ |
| Реализовать SaveManager | 🔴 Высокий | ⬜ |
| Интегрировать Яндекс SDK | 🟡 Средний | ⬜ |
| Добавить звуки | 🟡 Средний | ⬜ |
| Создать вопросы (questions.json) | 🟡 Средний | ⬜ |
| Сгенерировать наклейки | 🟢 Низкий | ⬜ |
| Добавить анимации | 🟢 Низкий | ⬜ |

---

## 🚀 КОМАНДЫ ДЛЯ CLI

```bash
# Запуск разработки
npm run dev

# Сборка для релиза
npm run build

# Проверка Git статуса
git status

# Коммит изменений
git add .
git commit -m "🎮 Добавлена сцена магазина"

# Отправка на GitHub
git push origin main
```

---

## 📞 СЛЕДУЮЩИЙ ШАГ

**Скажи какую задачу реализовать первой**, и я дам подробные инструкции для CLI:

| Опция | Задача |
|-------|--------|
| **A** | Создать структуру папок и файлы |
| **B** | Реализовать MenuScene с кнопками |
| **C** | Реализовать ShopScene с паками |
| **D** | Настроить SaveManager + Яндекс SDK |
| **E** | Создать базу вопросов (questions.json) |

**Напиши букву (A/B/C/D/E) и начнём!** 🎮