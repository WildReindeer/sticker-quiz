# 🚀 ЗАДАЧА A: СОЗДАНИЕ СТРУКТУРЫ ПРОЕКТА

Отлично! Начинаем с фундамента. Вот подробные инструкции для CLI агента.

---

## 📋 ШАГ 1: СОЗДАНИЕ СТРУКТУРЫ ПАПОК

Выполни в терминале (в папке `sticker-quiz`):

```bash
# Создаём основные папки
mkdir -p public/assets/{packs,ui,stickers,audio}
mkdir -p src/{scenes,components,managers,data}

# Создаём пустые файлы (для Windows PowerShell)
New-Item -Path "src/scenes/BootScene.js" -ItemType File -Force
New-Item -Path "src/scenes/MenuScene.js" -ItemType File -Force
New-Item -Path "src/scenes/QuizScene.js" -ItemType File -Force
New-Item -Path "src/scenes/ShopScene.js" -ItemType File -Force
New-Item -Path "src/scenes/AlbumScene.js" -ItemType File -Force
New-Item -Path "src/scenes/ProfileScene.js" -ItemType File -Force
New-Item -Path "src/components/PackCard.js" -ItemType File -Force
New-Item -Path "src/components/CurrencyBar.js" -ItemType File -Force
New-Item -Path "src/managers/GameManager.js" -ItemType File -Force
New-Item -Path "src/managers/SaveManager.js" -ItemType File -Force
New-Item -Path "src/managers/AdManager.js" -ItemType File -Force
New-Item -Path "src/data/questions.json" -ItemType File -Force
New-Item -Path "src/data/stickers.json" -ItemType File -Force
New-Item -Path "src/data/packs.json" -ItemType File -Force
New-Item -Path "src/config.js" -ItemType File -Force
New-Item -Path "src/main.js" -ItemType File -Force

# Для macOS/Linux используй:
# touch src/scenes/BootScene.js src/scenes/MenuScene.js ...
```

---

## 📋 ШАГ 2: НАСТРОЙКА PACKAGE.JSON

Открой `package.json` и замени содержимое на:

```json
{
  "name": "sticker-quiz",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  },
  "dependencies": {
    "phaser": "^3.80.0"
  }
}
```

**Затем выполни:**
```bash
npm install
```

---

## 📋 ШАГ 3: НАСТРОЙКА VITE.CONFIG.JS

Открой `vite.config.js` и замени содержимое на:

```javascript
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  server: {
    host: true,
    port: 3000
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
})
```

---

## 📋 ШАГ 4: НАСТРОЙКА INDEX.HTML

Открой `index.html` и замени содержимое на:

```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="Викторина + Альбом наклеек">
  <title>Викторина + Наклейки</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      background-color: #1a1a1a;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      overflow: hidden;
      font-family: 'Montserrat', sans-serif;
    }
    
    #game-container {
      width: 100%;
      max-width: 480px;
      aspect-ratio: 9/16;
      background-color: #FDFBF7;
      box-shadow: 0 0 20px rgba(0,0,0,0.3);
    }
    
    @media (min-width: 481px) {
      #game-container {
        max-width: 480px;
        height: 854px;
      }
    }
  </style>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Russo+One&display=swap" rel="stylesheet">
</head>
<body>
  <div id="game-container"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

---

## 📋 ШАГ 5: СОЗДАНИЕ CONFIG.JS

Открой `src/config.js` и вставь:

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

## 📋 ШАГ 6: СОЗДАНИЕ SAVEMANAGER.JS

Открой `src/managers/SaveManager.js` и вставь:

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

    localStorage.setItem('stickerQuizSave', JSON.stringify(this.data));
    console.log('✅ Сохранение в localStorage');
  }

  addSticker(sticker) {
    const exists = this.data.stickers.find(s => s.id === sticker.id);
    if (!exists) {
      this.data.stickers.push(sticker);
      this.save();
      return true;
    }
    return false;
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

  addKeys(amount) {
    this.data.keys += amount;
    this.save();
  }
}
```

---

## 📋 ШАГ 7: СОЗДАНИЕ MAIN.JS

Открой `src/main.js` и вставь:

```javascript
import Phaser from 'phaser';
import { GAME_CONFIG } from './config';
import MenuScene from './scenes/MenuScene';
import QuizScene from './scenes/QuizScene';
import ShopScene from './scenes/ShopScene';
import AlbumScene from './scenes/AlbumScene';
import ProfileScene from './scenes/ProfileScene';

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

async function startGame() {
  await initYandexSDK();
  const game = new Phaser.Game(config);
  console.log('🎮 Игра запущена!');
}

startGame();
```

---

## 📋 ШАГ 8: СОЗДАНИЕ MENUSCENE.JS

Открой `src/scenes/MenuScene.js` и вставь:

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

    console.log('✅ MenuScene загружена');
  }
}
```

---

## 📋 ШАГ 9: ЗАПУСК И ПРОВЕРКА

```bash
# Запуск сервера разработки
npm run dev

# Открой в браузере: http://localhost:3000
```

**Должно появиться главное меню с 4 кнопками!**

---

## 📋 ШАГ 10: ПЕРВЫЙ GIT COMMIT

```bash
# В новом терминале
git add .
git commit -m "🏗️ A: Создана базовая структура проекта"
git push origin main
```

---

## ✅ ЧЕК-ЛИСТ ЗАДАЧИ A

| Задача | Статус |
|--------|--------|
| Папки созданы | ⬜ |
| package.json настроен | ⬜ |
| vite.config.js настроен | ⬜ |
| index.html обновлён | ⬜ |
| config.js создан | ⬜ |
| SaveManager.js создан | ⬜ |
| main.js создан | ⬜ |
| MenuScene.js создан | ⬜ |
| Игра запускается (npm run dev) | ⬜ |
| Git commit отправлен | ⬜ |

