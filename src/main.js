import Phaser from 'phaser';
import { GAME_CONFIG } from './config';
import BootScene from './scenes/BootScene';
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
  scene: [BootScene, MenuScene, QuizScene, ShopScene, AlbumScene, ProfileScene]
};

async function startGame() {
  await initYandexSDK();
  const game = new Phaser.Game(config);
  console.log('🎮 Игра запущена!');
}

startGame();
