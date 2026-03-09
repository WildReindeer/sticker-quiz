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
