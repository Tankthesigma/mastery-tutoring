// Build the deployable site, excluding the design studio and mock reviews.
import './build.mjs';
import { cp, rm, readFile, writeFile } from 'node:fs/promises';

const publish = new URL('publish/', import.meta.url);
const dist = new URL('dist/', import.meta.url);
await rm(publish, { recursive: true, force: true });
await cp(dist, publish, { recursive: true });
const reviewFile = new URL('reviews.js', publish);
const reviews = (await readFile(reviewFile, 'utf8')).split('// Local design previews only.')[0];
if (!reviews.includes('const publishedStories') || reviews.includes('previewStories')) {
  throw new Error('Check review data before publishing.');
}
await writeFile(reviewFile, reviews);
