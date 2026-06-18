const fs = require('fs');
const path = require('path');

const files = ['Paper1.tsx', 'Paper2.tsx', 'Paper3.tsx', 'Paper4.tsx'];
const pagesDir = path.join(__dirname, '..', 'src', 'pages');

files.forEach(file => {
  const filePath = path.join(pagesDir, file);
  if (!fs.existsSync(filePath)) {
    console.log(`${file} does not exist.`);
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  console.log(`\n=== Scanning ${file} ===`);
  let matches = 0;
  lines.forEach((line, idx) => {
    if (line.includes('physicsandmathstutor')) {
      console.log(`Line ${idx + 1}: ${line.trim()}`);
      matches++;
    }
  });
  console.log(`Total matches in ${file}: ${matches}`);
});
