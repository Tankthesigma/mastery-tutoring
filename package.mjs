// Produce a standalone archive with published testimonials only.
import './build.mjs';
import {cp, mkdtemp, readFile, writeFile, rm, copyFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const stage=await mkdtemp(join(tmpdir(),'mastery-site-'));
try {
  const root=join(stage,'site');
  await cp(new URL('dist/',import.meta.url),root,{recursive:true});
  const source=await readFile(join(root,'reviews.js'),'utf8');
  const published=source.split('// Local design previews only.')[0];
  if(!published.includes('const publishedStories')||published.includes('previewStories'))throw Error('Check review data before publishing.');
  await writeFile(join(root,'reviews.js'),published);
  const archive=join(stage,'site.zip');
  execFileSync('zip',['-qr',archive,'.','-x','*.DS_Store'],{cwd:root});
  await copyFile(archive,new URL('Mastery-Tutoring-site.zip',import.meta.url));
} finally {
  await rm(stage,{recursive:true,force:true});
}
