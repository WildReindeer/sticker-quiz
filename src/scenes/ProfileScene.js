import Phaser from 'phaser';

export default class ProfileScene extends Phaser.Scene {
  constructor() {
    super('ProfileScene');
  }

  create() {
    const { width } = this.scale;

    this.add.text(width / 2, 60, '👤 ПРОФИЛЬ', {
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

    this.add.text(width / 2, 150, 'Статистика игрока', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '24px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    this.add.text(width / 2, 220, 'Игр сыграно: 0', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '18px',
      color: '#7F8C8D'
    }).setOrigin(0.5);

    this.add.text(width / 2, 260, 'Правильных ответов: 0', {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '18px',
      color: '#7F8C8D'
    }).setOrigin(0.5);

    console.log('✅ ProfileScene загружена');
  }
}
