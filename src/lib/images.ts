import { IMAGE_CREDITS } from '../data/imageCredits';

// Wikimedia 只提供固定档位的缩略图，其他宽度会返回 400
const THUMB_WIDTHS = [330, 500, 960, 1280, 1920];
const COMMONS_URL =
  /^https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?(\w\/\w\w)\/([^/]+)/;

/** Commons 文件名（解码后），非 Commons 图片返回 null */
export function commonsFile(url: string): string | null {
  const match = COMMONS_URL.exec(url);
  return match ? decodeURIComponent(match[2]) : null;
}

/** 按需取合适尺寸，避免直接下载几 MB 到二十几 MB 的原图 */
export function imageSources(url: string): { src: string; srcSet?: string } {
  const match = COMMONS_URL.exec(url);
  const originalWidth = match ? IMAGE_CREDITS[decodeURIComponent(match[2])]?.[0] : undefined;
  if (!match || !originalWidth) return { src: url };

  const [, dir, file] = match;
  const original = `https://upload.wikimedia.org/wikipedia/commons/${dir}/${file}`;
  // 文件名过长时 Commons 的缩略图统一命名为 thumbnail
  const name = decodeURIComponent(file);
  const thumbName =
    new TextEncoder().encode(name).length > 160 ? `thumbnail${name.slice(name.lastIndexOf('.'))}` : file;
  const thumb = (w: number) =>
    `https://thumb.wikimedia.org/wikipedia/commons/thumb/${dir}/${file}/${w}px-${thumbName}`;

  const widths = THUMB_WIDTHS.filter((w) => w < originalWidth);
  const candidates = widths.map((w) => `${thumb(w)} ${w}w`);
  // 原图本身就不大时，把原图作为最大一档
  if (originalWidth <= 1280) candidates.push(`${original} ${originalWidth}w`);
  return {
    src: widths.includes(960) ? thumb(960) : original,
    srcSet: candidates.join(', '),
  };
}

export function imageCredit(url: string) {
  const file = commonsFile(url);
  const credit = file ? IMAGE_CREDITS[file] : undefined;
  if (!file || !credit) return null;
  const [, author, license, licenseUrl] = credit;
  return {
    title: file.replace(/_/g, ' ').replace(/\.\w+$/, ''),
    author,
    license,
    licenseUrl,
    pageUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
  };
}

// 目前只有这一张图拍的是实体模型，其余“模型图”都是真机/真车照片
const MODEL_PHOTOS = new Set(['Kyoto_Railway_Museum_(1)_-_JNR_Shinkansen_Series_0_car_22-1_model.jpg']);

export function isModelPhoto(url: string): boolean {
  return MODEL_PHOTOS.has(commonsFile(url) ?? '');
}
