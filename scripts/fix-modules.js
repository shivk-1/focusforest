import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const bgFilePath = resolve('dist/background.js');
let bgContent = readFileSync(bgFilePath, 'utf-8');

bgContent = bgContent.replace(/^export\s*\{[^}]*\}\s*;?\s*$/gm, '');
bgContent = bgContent.replace(/^export\s+/gm, '');

if (bgContent.includes('import ')) {
  console.log('Warning: background.js still has imports. Manual bundling needed.');
}

writeFileSync(bgFilePath, bgContent);
console.log('Fixed background.js');
