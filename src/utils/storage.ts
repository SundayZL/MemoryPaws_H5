import { AppData, PetInfo, Memory, RitualData, Letter } from '../types';

const STORAGE_KEY = 'memorypaws_data';

const defaultRitualData: RitualData = {
  lightingCount: 0,
  feedingCount: 0,
  feedingResetDate: new Date().toISOString().split('T')[0],
  letters: [],
};

export const storage = {
  // 获取所有数据
  getData(): AppData {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          ...parsed,
          ritualData: {
            ...defaultRitualData,
            ...parsed.ritualData,
          },
        };
      }
    } catch (error) {
      console.error('读取存储数据失败:', error);
    }
    return {
      memories: [],
      ritualData: defaultRitualData,
    };
  },

  // 保存所有数据
  saveData(data: AppData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('保存数据失败:', error);
    }
  },

  // 保存宠物信息
  savePetInfo(petInfo: PetInfo): void {
    const data = this.getData();
    data.petInfo = petInfo;
    this.saveData(data);
  },

  // 获取宠物信息
  getPetInfo(): PetInfo | undefined {
    return this.getData().petInfo;
  },

  // 添加回忆
  addMemory(memory: Memory): void {
    const data = this.getData();
    data.memories.push(memory);
    this.saveData(data);
  },

  // 获取所有回忆
  getMemories(): Memory[] {
    return this.getData().memories;
  },

  // 删除回忆
  deleteMemory(memoryId: string): void {
    const data = this.getData();
    data.memories = data.memories.filter(m => m.id !== memoryId);
    this.saveData(data);
  },

  // 添加信件
  addLetter(letter: Letter): void {
    const data = this.getData();
    data.ritualData.letters.push(letter);
    this.saveData(data);
  },

  // 获取所有信件
  getLetters(): Letter[] {
    return this.getData().ritualData.letters;
  },

  // 更新仪式数据
  updateRitualData(updates: Partial<RitualData>): void {
    const data = this.getData();
    data.ritualData = {
      ...data.ritualData,
      ...updates,
    };
    this.saveData(data);
  },

  // 检查是否需要重置投喂次数
  checkFeedingReset(): void {
    const data = this.getData();
    const today = new Date().toISOString().split('T')[0];
    if (data.ritualData.feedingResetDate !== today) {
      data.ritualData.feedingCount = 0;
      data.ritualData.feedingResetDate = today;
      this.saveData(data);
    }
  },

  // 清空所有数据
  clearAll(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};

