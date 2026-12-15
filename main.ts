import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const rows = JSON.parse(readFileSync(inDir + '/' + name, 'utf8'));

const seen = Object.create(null);
const flat = new Array(rows.length);
const quoteRe = /[",\n\r]/;

function esc(s) {
  return quoteRe.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
}

function walk(obj, prefix, out) {
  for (const key in obj) {
    const value = obj[key];
    const col = prefix === '' ? key : prefix + '.' + key;
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      walk(value, col, out);
    } else {
      seen[col] = 1;
      out[col] = value === null ? '' : Array.isArray(value) ? esc(JSON.stringify(value)) : typeof value === 'string' ? esc(value) : String(value);
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const out = Object.create(null);
  walk(rows[i], '', out);
  flat[i] = out;
}

const cols = Object.keys(seen).sort();

const parts = [cols.map(esc).join(',') + '\n'];
for (let i = 0; i < flat.length; i++) {
  const row = flat[i];
  const cells = new Array(cols.length);
  for (let j = 0; j < cols.length; j++) {
    const v = row[cols[j]];
    cells[j] = v === undefined ? '' : v;
  }
  parts.push(cells.join(',') + '\n');
}

writeFileSync(outDir + '/' + (name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out'), parts.join(''));
