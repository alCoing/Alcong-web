// 빌드 뒤에 사이트맵(sitemap.xml)과 robots.txt를 만듭니다.
// noindex인 초안 페이지는 사이트맵에서 뺍니다.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const site = (process.env.VITE_SITE_URL ?? 'https://alcong.example').replace(/\/$/, '');

/** dist 아래의 index.html을 모두 찾아 [주소, noindex 여부]로 돌려줍니다 */
function collect(dir, base = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      out.push(...collect(path.join(dir, entry.name), `${base}/${entry.name}`));
    } else if (entry.name === 'index.html') {
      const html = fs.readFileSync(path.join(dir, entry.name), 'utf8');
      out.push({ url: `${base}/`, noindex: /name="robots"[^>]*noindex/.test(html) });
    }
  }
  return out;
}

const pages = collect(dist)
  .filter((p) => !p.noindex)
  .sort((a, b) => a.url.localeCompare(b.url));

const urls = pages.map((p) => `  <url><loc>${site}${p.url}</loc></url>`).join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
);
console.log(`sitemap: ${pages.length} pages (${pages.map((p) => p.url).join(', ')})`);

// 정적 호스팅이 없는 주소에서 보여 줄 404.html (사이트맵에는 noindex라 들어가지 않습니다)
const notFound = path.join(dist, '404', 'index.html');
if (fs.existsSync(notFound)) {
  fs.copyFileSync(notFound, path.join(dist, '404.html'));
  fs.rmSync(path.join(dist, '404'), { recursive: true });
}
