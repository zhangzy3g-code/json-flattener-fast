// Flatten a JSON array of objects into dotted-column CSV.
// Nested plain objects are flattened with '.'-joined keys; arrays stay as
// compact JSON text; null and missing fields are empty cells.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const name = readdirSync(inputDir)[0];
const rows = JSON.parse(readFileSync(inputDir + '/' + name, 'utf8'));

// Quote a field exactly when it holds a comma, quote, LF or CR.
const NEEDS_QUOTE = /[",\n\r]/;
function quote(s) {
  return NEEDS_QUOTE.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

// Null-prototype dictionary: column names like __proto__ or constructor
// must behave as ordinary keys, and it doubles as the column-index map
// once the header order is known.
const columns = [];
const columnIndex = Object.create(null);
const flatRows = [];

function walk(obj, prefix, pairs) {
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const value = obj[key];
    const column = prefix === '' ? key : prefix + '.' + key;
    let cell;
    if (typeof value === 'object') {
      if (value === null) cell = '';
      else if (Array.isArray(value)) cell = quote(JSON.stringify(value));
      else {
        walk(value, column, pairs);
        continue;
      }
    } else if (typeof value === 'string') {
      cell = quote(value);
    } else {
      cell = String(value); // number (JSON.stringify form) or boolean
    }
    if (columnIndex[column] === undefined) {
      columnIndex[column] = 0;
      columns.push(column);
    }
    pairs.push(column, cell);
  }
}

for (let r = 0; r < rows.length; r++) {
  const pairs = [];
  walk(rows[r], '', pairs);
  flatRows.push(pairs);
}

const header = columns.sort(); // default UTF-16 code-unit order
for (let i = 0; i < header.length; i++) columnIndex[header[i]] = i;

const quotedHeader = new Array(header.length);
for (let i = 0; i < header.length; i++) quotedHeader[i] = quote(header[i]);
const lines = [quotedHeader.join(',')];

// Reuse one cells buffer; only the slots a row filled need clearing.
const cells = new Array(header.length).fill('');
for (let r = 0; r < flatRows.length; r++) {
  const pairs = flatRows[r];
  for (let i = 0; i < pairs.length; i += 2) {
    cells[columnIndex[pairs[i]]] = pairs[i + 1];
  }
  lines.push(cells.join(','));
  for (let i = 0; i < pairs.length; i += 2) {
    cells[columnIndex[pairs[i]]] = '';
  }
}

const outName = name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out';
writeFileSync(outputDir + '/' + outName, lines.join('\n') + '\n');
