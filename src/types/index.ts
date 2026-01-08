export interface PetInfo {
  id: string;
  avatar: string;
  nickname: string;
  category: 'dog' | 'cat' | 'other';
  passingDate: string; // YYYY-MM-DD
}

export interface Memory {
  id: string;
  image: string;
  date: string; // YYYY-MM-DD
  createdAt: number;
}

export interface Letter {
  id: string;
  content: string;
  createdAt: number;
}

export interface RitualData {
  lightingCount: number;
  lightingEndTime?: number; // timestamp when lighting ends
  feedingCount: number;
  feedingResetDate: string; // YYYY-MM-DD
  letters: Letter[];
}

export interface AppData {
  petInfo?: PetInfo;
  memories: Memory[];
  ritualData: RitualData;
}

