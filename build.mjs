// Only copy the chosen identity and site files. Keep the design studio local.
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('./', import.meta.url);
const out = new URL('dist/', root);
await mkdir(out, { recursive: true });
for (const file of [
  'style.css', 'zh.js', 'looks.css', 'looks.js', 'consultation-config.js', 'site.js', 'quiz.js', 'reviews.js', 'assets/fonts/geist-latin-wght-normal.woff2',
  'assets/fonts/geist-LICENSE.txt','assets/credits.txt','assets/vendor','assets/diagrams','assets/tutors',
  'assets/peers.jpg','assets/library.jpg','assets/writing.jpg','assets/partners.jpg',
  'assets/fonts/anton-latin-400-normal.woff2','assets/fonts/anton-LICENSE.txt',
  'assets/fonts/instrument-serif-latin-400-normal.woff2','assets/fonts/instrument-serif-latin-400-italic.woff2',
  'assets/fonts/instrument-serif-LICENSE.txt',
  'assets/mastery/stride-gold.svg', 'assets/mastery/stride-mark-gold.svg'
]) {
  const target = new URL(file, out);
  await mkdir(new URL('./', target), { recursive: true });
  await cp(new URL(file, root), target, { recursive: true });
}
const html = await readFile(new URL('index.html', root), 'utf8');
const release = html.replace(/  <!-- Design preview -->[\s\S]*?<!-- End design preview -->\n/, '');
await writeFile(new URL('index.html', out), release);
