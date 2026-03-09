import Phaser from 'phaser';
import { STICKER_ALBUMS } from '../config';

export default class AlbumScene extends Phaser.Scene {
  constructor() {
    super('AlbumScene');
  }

  create() {
    const { width } = this.scale;

    this.add.text(width / 2, 60, '📒 АЛЬБОМ', {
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

    this.add.text(width / 2, 150, 'Альбомы наклеек', {
      fontFamily: '"Russo One", sans-serif',
      fontSize: '24px',
      color: '#2C3E50'
    }).setOrigin(0.5);

    STICKER_ALBUMS.forEach((album, index) => {
      this.add.text(width / 2, 200 + (index * 50), `${album.name} - ${album.stickers} наклеек`, {
        fontFamily: '"Montserrat", sans-serif',
        fontSize: '16px',
        color: '#7F8C8D'
      }).setOrigin(0.5);
    });

    console.log('✅ AlbumScene загружена');
  }
}
