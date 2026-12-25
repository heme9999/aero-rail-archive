// 从 Wikimedia Commons 官方 API 核对全部图片，并生成署名/许可数据。
// 用法: npm run images:check （只核对） / npm run images:update （核对并重写 imageCredits.ts）
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const outFile = new URL('src/data/imageCredits.ts', root);
const write = process.argv.includes('--write');

const source = ['src/data/database.ts', 'src/data/prototypes.ts']
  .map((f) => readFileSync(new URL(f, root), 'utf8'))
  .join('\n');

const files = [
  ...new Set(
    [...source.matchAll(/https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?\w\/\w\w\/([^/'"]+)/g)].map(
      (m) => decodeURIComponent(m[1]),
    ),
  ),
].sort();

// Commons 的目录由文件名 MD5 决定，目录写错时图片会 404
const badPaths = [
  ...source.matchAll(/https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?(\w\/\w\w)\/([^/'"]+)/g),
].filter(([, dir, file]) => {
  const hash = createHash('md5').update(decodeURIComponent(file)).digest('hex');
  return dir !== `${hash[0]}/${hash.slice(0, 2)}`;
});

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' };
const text = (html = '') =>
  html
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(\w+);/g, (all, name) => entities[name] ?? all)
    .replace(/\s+/g, ' ')
    .replace(/ ([.,;)])/g, '$1')
    .trim();

const credits = {};
const missing = [];
for (let i = 0; i < files.length; i += 40) {
  const batch = files.slice(i, i + 40);
  const res = await fetch('https://commons.wikimedia.org/w/api.php', {
    method: 'POST',
    headers: { 'User-Agent': 'image-credit-check/1.0' },
    body: new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      redirects: '1',
      prop: 'imageinfo',
      iiprop: 'size|extmetadata',
      iiextmetadatafilter: 'Artist|Attribution|LicenseShortName|LicenseUrl',
      titles: batch.map((f) => `File:${f}`).join('|'),
    }),
  });
  if (!res.ok) throw new Error(`Commons API HTTP ${res.status}`);
  const { query } = await res.json();
  const renamed = new Map([...(query.normalized ?? []), ...(query.redirects ?? [])].map((r) => [r.from, r.to]));
  const pages = new Map(query.pages.map((p) => [p.title, p]));
  for (const file of batch) {
    let title = `File:${file}`;
    while (renamed.has(title)) title = renamed.get(title);
    const info = pages.get(title)?.imageinfo?.[0];
    if (!info) {
      missing.push(file);
      continue;
    }
    const meta = info.extmetadata;
    credits[file] = [
      info.width,
      text(meta.Attribution?.value) || text(meta.Artist?.value),
      text(meta.LicenseShortName?.value),
      meta.LicenseUrl?.value ?? '',
    ];
  }
}

console.log(`图片文件 ${files.length} 个，Commons 上缺失 ${missing.length} 个`);
for (const file of missing) console.error(`缺失: ${file}`);
if (write) {
  const lines = Object.entries(credits).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`);
  writeFileSync(
    outFile,
    `// 由 scripts/update-image-credits.mjs 自动生成，请勿手改。数据来源: Wikimedia Commons API。\n` +
      `// 文件名: [原图宽度, 作者, 许可, 许可链接]\n` +
      `export const IMAGE_CREDITS: Record<string, [number, string, string, string]> = {\n${lines.join('\n')}\n};\n`,
  );
  console.log('已更新 src/data/imageCredits.ts');
}
for (const [url] of badPaths) console.error(`路径目录错误: ${url}`);
if (missing.length || badPaths.length) process.exitCode = 1;
