import Phaser from 'phaser';

export default class ProfileScene extends Phaser.Scene {
  constructor() {
    super('ProfileScene');
  }

  create() {
    const { width, height } = this.scale;

    // Фон
    this.add.rectangle(0, 0, width, height, 0xD3D3D3).setOrigin(0);

    // Заголовок
    this.add.text(width / 2, 100, '👤 ПРОФИЛЬ', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '36px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    // Текст-заглушка
    this.add.text(width / 2, 300, 'Сцена профиля\n(в разработке)', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '20px',
      color: '#2C3E50',
      align: 'center'
    }).setOrigin(0.5);

    // Кнопка Назад
    const backBtn = this.add.rectangle(width / 2, 700, 200, 60, 0xBDC3C7)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);

    this.add.text(width / 2, 700, '← Назад', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '20px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    backBtn.on('pointerover', () => backBtn.setFillStyle(0xAEB6B9));
    backBtn.on('pointerout', () => backBtn.setFillStyle(0xBDC3C7));
    backBtn.on('pointerdown', () => this.scene.start('MenuScene'));

    console.log('✅ ProfileScene загружена');
  }
}
