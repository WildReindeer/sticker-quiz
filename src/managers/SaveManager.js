export class SaveManager {
  constructor(scene) {
    this.scene = scene;
    this.data = {
      coins: 500,
      keys: 5,
      hearts: 10,
      stickers: [],
      albums: {},
      stats: {
        gamesPlayed: 0,
        correctAnswers: 0,
        totalAnswers: 0
      }
    };
  }

  async load() {
    if (window.YaGames && window.ysdk) {
      try {
        const player = window.ysdk.getPlayer();
        const savedData = await player.getData();
        if (savedData && Object.keys(savedData).length > 0) {
          this.data = { ...this.data, ...savedData };
          console.log('✅ Загрузка из Яндекс Облака');
          return;
        }
      } catch (e) {
        console.warn('⚠️ Яндекс SDK не доступен, используем localStorage');
      }
    }

    const saved = localStorage.getItem('stickerQuizSave');
    if (saved) {
      this.data = JSON.parse(saved);
      console.log('✅ Загрузка из localStorage');
    }
  }

  async save() {
    if (window.YaGames && window.ysdk) {
      try {
        const player = window.ysdk.getPlayer();
        await player.setData(this.data);
        console.log('✅ Сохранение в Яндекс Облако');
        return;
      } catch (e) {
        console.warn('⚠️ Яндекс SDK не доступен');
      }
    }

    localStorage.setItem('stickerQuizSave', JSON.stringify(this.data));
    console.log('✅ Сохранение в localStorage');
  }

  addSticker(sticker) {
    const exists = this.data.stickers.find(s => s.id === sticker.id);
    if (!exists) {
      this.data.stickers.push(sticker);
      this.save();
      return true;
    }
    return false;
  }

  spendKeys(amount) {
    if (this.data.keys >= amount) {
      this.data.keys -= amount;
      this.save();
      return true;
    }
    return false;
  }

  addCoins(amount) {
    this.data.coins += amount;
    this.save();
  }

  addKeys(amount) {
    this.data.keys += amount;
    this.save();
  }
}
