import type { LocalizedString } from '../types';

/** 照片拍的不是所在条目的车型或涂装时，在照片上直接注明（键为 Commons 文件名） */
export const PHOTO_NOTES: Record<string, LocalizedString> = {
  'Comac_ARJ21-700.jpg': { zh: '图为印尼翎亚航空 PK-TJA，不是华夏航空', en: 'Shows TransNusa PK-TJA, not China Express' },
  'Etihad_Airways_(50_Years_Livery),_A6-XWB,_Airbus_A350-1041.jpg': { zh: '图为 A350-1000，不是 787-9', en: 'Shows an A350-1000, not a 787-9' },
};
