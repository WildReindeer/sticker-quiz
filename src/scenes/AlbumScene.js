import Phaser from 'phaser';

export default class AlbumScene extends Phaser.Scene {
  constructor() {
    super('AlbumScene');
  }

  create() {
    const { width, height } = this.scale;

    // Фон
    this.add.rectangle(0, 0, width, height, 0xF5DEB3).setOrigin(0);

    // Заголовок
    this.add.text(width / 2, 100, '📒 АЛЬБОМ', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '36px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    // Текст-заглушка
    this.add.text(width / 2, 300, 'Сцена альбома\n(в разработке)', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '20px',
      color: '#2C3E50',
      align: 'center'
    }).setOrigin(0.5);

    // Кнопка Назад
    const backBtn = this.add.rectangle(width / 2, 700, 200, 60, 0x4A90D9)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);

    this.add.text(width / 2, 700, '← Назад', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '20px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    backBtn.on('pointerover', () => backBtn.setFillStyle(0x3A7BC9));
    backBtn.on('pointerout', () => backBtn.setFillStyle(0x4A90D9));
    backBtn.on('pointerdown', () => this.scene.start('MenuScene'));

    console.log('✅ AlbumScene загружена');
  }
}
