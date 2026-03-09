import Phaser from 'phaser';
import { PACKS } from '../config';
import { SaveManager } from '../managers/SaveManager';

export default class ShopScene extends Phaser.Scene {
  constructor() {
    super('ShopScene');
  }

  async create() {
    const { width } = this.scale;
    this.saveManager = new SaveManager(this);
    await this.saveManager.load();

    this.add.text(width / 2, 60, '🏪 МАГАЗИН', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '32px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    const backBtn = this.add.text(30, 60, '← Назад', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '18px',
      color: '#7F8C8D'
    }).setInteractive({ useHandCursor: true });

    backBtn.on('pointerdown', () => this.scene.start('MenuScene'));

    this.currencyText = this.add.text(width / 2, 110,
      `🪙 ${this.saveManager.data.coins}  🔑 ${this.saveManager.data.keys}  ❤️ ${this.saveManager.data.hearts}`,
      {
        fontFamily: '"Russo One", sans-serif',
        fontSize: '20px',
        color: '#2C3E50'
      }
    ).setOrigin(0.5);

    this.add.text(width / 2, 200, '📦 Паки наклеек (В разработке)', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '20px',
      color: '#7F8C8D'
    }).setOrigin(0.5);

    console.log('✅ ShopScene загружена');
  }
}
