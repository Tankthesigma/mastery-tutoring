// Build a separate comparison folder without the repository or source artwork.
import {cp, mkdir} from 'node:fs/promises';
import '../build.mjs';
const root = new URL('../',import.meta.url);
const studio = new URL('studio/',root);
await mkdir(studio,{recursive:true});
await cp(new URL('dist/',root),studio,{recursive:true});
for (const file of ['index.html','themes.js','assets/mastery.js','design/preview.js',
  'design/edge','design/rise','design/Mastery-10.zip','design/Mastery-A-J.zip']){
  await cp(new URL(file,root),new URL(file,studio),{recursive:true});
}
