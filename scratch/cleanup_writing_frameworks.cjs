const fs = require('fs');
const path = require('path');

const targetFiles = [
  'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/IGCSE.tsx',
  'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper1.tsx',
  'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper2.tsx',
  'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper3.tsx'
];

targetFiles.forEach(filePath => {
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');
  console.log(`Cleaning file: ${path.basename(filePath)}`);

  // Replace invalid ",\n\s*,\s*template" or "\n\s*,\s*template" with ",\n                template"
  content = content.replace(/\n\s*,\s*template:/g, ',\n                template:');
  
  // Clean up any double commas
  content = content.replace(/,\s*,/g, ',');

  // Also clean up formatting around closing braces if it got squished like "...template: "..."}" to "...template: "..."\n              }"
  // Let's check if the closing brace got squished: "template: "..."}"
  // Replace "template: \"[^\"]+\"}" with "template: \"[^\"]+\"\n              }"
  content = content.replace(/(template:\s*["`'].*?["`'])\s*\}/g, (match, p1) => {
    return p1 + '\n              }';
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Cleaned ${path.basename(filePath)}.`);
});
