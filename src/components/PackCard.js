// Компонент карточки пака
export class PackCard {
  constructor(scene, x, y, packData) {
    this.scene = scene;
    this.packData = packData;
    this.container = scene.add.container(x, y);
    this.create();
  }

  create() {
    // Реализация будет добавлена позже
  }
}
