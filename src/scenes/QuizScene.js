import Phaser from 'phaser';

export default class QuizScene extends Phaser.Scene {
  constructor() {
    super('QuizScene');
  }

  create() {
    const { width, height } = this.scale;

    this.add.text(width / 2, height / 2, '🎮 ВИКТОРИНА\n(В разработке)', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '32px',
      color: '#2C3E50',
      align: 'center'
    }).setOrigin(0.5);

    // Кнопка Назад
    const backBtn = this.add.text(30, 60, '← Назад', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '18px',
      color: '#7F8C8D'
    }).setInteractive({ useHandCursor: true });

    backBtn.on('pointerdown', () => this.scene.start('MenuScene'));
  }
}
