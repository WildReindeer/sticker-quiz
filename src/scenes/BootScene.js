import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    // Загрузка ассетов
  }

  create() {
    this.scene.start('MenuScene');
  }
}
