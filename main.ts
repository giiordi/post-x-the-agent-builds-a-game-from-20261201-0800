import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Read first so output may safely be the source directory too.
// Keeping the Buffer intact preserves whitespace and every source byte.
const source = fileURLToPath(new URL('./POST.json', import.meta.url));
const bytes = readFileSync(source);
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(output, { recursive: true });
writeFileSync(join(output, 'POST.json'), bytes);
