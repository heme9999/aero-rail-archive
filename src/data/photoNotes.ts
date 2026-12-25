import type { LocalizedString } from '../types';

/** 照片拍的不是所在条目的车型或涂装时，在照片上直接注明（键为 Commons 文件名） */
export const PHOTO_NOTES: Record<string, LocalizedString> = {
  '20241102_CR400BF-5021@G6353.jpg': { zh: '图为标准型 CR400BF-5021，不是 CR400BF-Z', en: 'Shows standard CR400BF-5021, not a CR400BF-Z' },
  'Comac_ARJ21-700.jpg': { zh: '图为印尼翎亚航空 PK-TJA，不是华夏航空', en: 'Shows TransNusa PK-TJA, not China Express' },
  'Eva_Air_Boeing_777-300ER_B-16701_(50859896286).jpg': { zh: '图为星空联盟涂装，不是 Hello Kitty', en: 'Shows the Star Alliance livery, not Hello Kitty' },
  'Front_Sri_Lankan_A330_4R-ALT_Chennai_Jul25_R16_07941.jpg': { zh: '图为 A330-200，不是 A330-300', en: 'Shows an A330-200, not an A330-300' },
  'British_Airways_Concorde_G-BOAC_03.jpg': { zh: '图为 Landor 涂装，不是查塔姆涂装', en: 'Shows the Landor livery, not Chatham' },
  'FXD1-J0280@HLC_(20240115093352).jpg': { zh: '图为白绿红特殊涂装，不是国槐绿', en: 'Shows a white, green and red scheme, not locust green' },
  'Singapore_Airlines_A380_9V-SKI_at_LSZH_(20039713823).jpg': { zh: '图为 SG50 彩绘，不是标准涂装', en: 'Shows the SG50 livery, not the standard one' },
  'Etihad_Airways,_A6-XWF,_Airbus_A350-1041.jpg': { zh: '图为 A350-1000，不是 787-9', en: 'Shows an A350-1000, not a 787-9' },
  'Etihad_Airways_(50_Years_Livery),_A6-XWB,_Airbus_A350-1041.jpg': { zh: '图为 A350-1000，不是 787-9', en: 'Shows an A350-1000, not a 787-9' },
};
