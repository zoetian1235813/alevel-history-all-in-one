const fs = require('fs');

const content = fs.readFileSync('src/pages/Slides.tsx', 'utf8');

const startIdx = content.indexOf('const courseData = {');
const endIdx = content.indexOf('};', startIdx) + 2; // end of courseData object

let idx = content.indexOf('{', startIdx) + 1;
let currentKey = '';
let currentVal = '';
let depth = 0;
let capturingKey = true;

const units = {};
let i = idx;
while (i < content.length) {
  if (capturingKey) {
    const keyMatch = content.substring(i).match(/^\s*([a-zA-Z0-9_]+)\s*:\s*\{/);
    if (keyMatch) {
      currentKey = keyMatch[1];
      i += keyMatch[0].length;
      capturingKey = false;
      depth = 1;
      currentVal = '{';
    } else {
      let nextBrace = content.indexOf('}', i);
      if (nextBrace !== -1 && content.substring(i, nextBrace).trim() === '') {
        // we reached the end of courseData
        break;
      } else {
        // could be empty space or error, advance
        i++;
      }
    }
  } else {
    const char = content.charAt(i);
    currentVal += char;
    if (char === '{') depth++;
    else if (char === '}') {
      depth--;
      if (depth === 0) {
        units[currentKey] = currentVal;
        capturingKey = true;
        
        let j = i + 1;
        while (j < content.length && /\s/.test(content.charAt(j))) j++;
        if (content.charAt(j) === ',') {
          i = j + 1;
          continue;
        }
      }
    }
    i++;
  }
}

if (!fs.existsSync('src/data/units')) {
  fs.mkdirSync('src/data/units', { recursive: true });
}

let importStmts = '';
let assignStmts = [];

for (const key in units) {
  const filePath = `src/data/units/${key}.tsx`;
  const fileContent = `import { ReactNode } from "react";\n\nexport const ${key}Data = ${units[key]};\n`;
  fs.writeFileSync(filePath, fileContent, 'utf8');
  console.log(`Created ${filePath}`);
  
  importStmts += `import { ${key}Data } from "../data/units/${key}";\n`;
  assignStmts.push(`  ${key}: ${key}Data`);
}

let newCourseDataStr = `const courseData: Record<string, any> = {\n${assignStmts.join(',\n')}\n};`;

// We inject importStmts right before const courseData
let newContent = content.substring(0, startIdx) + importStmts + '\n' + newCourseDataStr + content.substring(endIdx);

fs.writeFileSync('src/pages/Slides.tsx', newContent, 'utf8');
console.log('Successfully updated src/pages/Slides.tsx');
