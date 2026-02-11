export interface CattleData {
  id: string;
  registrationNumber: string; // 個体識別番号 or 登録番号
  name: string; // 名号
  birthDate: string; // 生年月日
  gender: string; // 性別
  breed: string; // 品種
  father: string; // 父
  mother: string; // 母
  maternalGrandfather: string; // 母の父
  notes?: string;
  imageUrl?: string; // Original image
  createdAt: number;
}

export type ScannedData = Omit<CattleData, 'id' | 'createdAt'>;

export enum AppState {
  HOME = 'HOME',
  SCANNING = 'SCANNING',
  EDITING = 'EDITING',
  SAVED = 'SAVED'
}
