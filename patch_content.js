const fs = require('fs');
const path = require('path');

const PAPER1 = "C:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper1.tsx";
const PAPER2 = "C:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper2.tsx";
const PAPER3 = "C:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper3.tsx";
const PAPER4 = "C:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper4.tsx";

function read(path) { return fs.readFileSync(path, 'utf-8'); }
function write(path, c) { fs.writeFileSync(path, c, 'utf-8'); console.log('Wrote ' + path); }

function findBounds(content, id) {
  const lines = content.split('\n');
  let start = -1, end = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith('"' + id + '":')) {
      start = i;
      let depth = 1;
      // Find opening brace
      for (let j = start + 1; j < lines.length; j++) {
        depth += (lines[j].match(/\{/g)||[]).length - (lines[j].match(/\}/g)||[]).length;
        if (depth <= 0) { end = j; break; }
      }
      break;
    }
  }
  if (start >= 0 && end >= 0) return { start, end, text: lines.slice(start, end + 1).join('\n') };
  return null;
}

function replaceOption(file, id, newContent) {
  const content = read(file);
  const bounds = findBounds(content, id);
  if (!bounds) { console.log(id + ': bounds not found!'); return; }
  const lines = content.split('\n');
  const before = lines.slice(0, bounds.start).join('\n');
  const after = lines.slice(bounds.end + 1).join('\n');
  write(file, before + '\n' + newContent.trim() + '\n' + after);
  console.log('Replaced ' + id + ' in ' + file);
}

console.log('Script loaded successfully');
// Test
const p1 = read(PAPER1);
const b1B = findBounds(p1, '1B');
console.log('1B bounds:', JSON.stringify(b1B ? {s: b1B.start, e: b1B.end, len: b1B.text.length} : null));
