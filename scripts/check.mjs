import { readFile, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
const data=JSON.parse(await readFile(new URL('../content/site.json',import.meta.url),'utf8'));
const categories=new Set(data.categories.map(c=>c.id));
assert.equal(categories.size,data.categories.length,'Category codes must be unique');
const ids=new Set();
for(const p of data.projects){assert(!ids.has(p.id),'Project codes must be unique');ids.add(p.id);assert(categories.has(p.category),'Project category must exist');for(const lang of ['en','ru'])assert(p.title[lang]&&p.summary[lang],`Project ${p.id} needs ${lang} text`);}
for(const cv of data.cv){await access(new URL('../'+cv.file,import.meta.url));const bytes=await readFile(new URL('../'+cv.file,import.meta.url));assert.equal(bytes.subarray(0,5).toString(),'%PDF-','CV must be a PDF');}
await access(new URL('../'+data.banner,import.meta.url));
console.log(`Content OK: ${data.projects.length} bilingual projects, ${categories.size} categories, ${data.cv.length} valid PDF files.`);
