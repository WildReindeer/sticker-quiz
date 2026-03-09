import Phaser from 'phaser';

export default class QuizScene extends Phaser.Scene {
  constructor() {
    super('QuizScene');
  }

  create() {
    const { width, height } = this.scale;

    // Фон
    this.add.rectangle(0, 0, width, height, 0x87CEEB).setOrigin(0);

    // Заголовок
    this.add.text(width / 2, 100, '🎮 ВИКТОРИНА', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '36px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    // Текст-заглушка
    this.add.text(width / 2, 300, 'Сцена викторины\n(в разработке)', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '20px',
      color: '#FFFFFF',
      align: 'center'
    }).setOrigin(0.5);

    // Кнопка Назад
    const backBtn = this.add.rectangle(width / 2, 700, 200, 60, 0xE74C3C)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);

    this.add.text(width / 2, 700, '← Назад', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '20px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    backBtn.on('pointerover', () => backBtn.setFillStyle(0xC0392B));
    backBtn.on('pointerout', () => backBtn.setFillStyle(0xE74C3C));
    backBtn.on('pointerdown', () => this.scene.start('MenuScene'));

    console.log('✅ QuizScene загружена');
  }
}
