const fs = require('fs');
const path = require('path');

const files = [
  '../src/pages/Paper1.tsx',
  '../src/pages/Paper2.tsx',
  '../src/pages/Paper3.tsx',
  '../src/pages/Paper4.tsx',
  '../src/pages/IGCSE.tsx'
];

files.forEach(relPath => {
  const filePath = path.join(__dirname, relPath);
  if (!fs.existsSync(filePath)) {
    console.error(`File does not exist: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');

  // Replace listItemVariants with type assertion as any to bypass v12 Framer Motion Variants Easing check
  content = content.replace(/variants=\{listItemVariants\}/g, 'variants={listItemVariants as any}');
  content = content.replace(/variants=\{pageVariants\}/g, 'variants={pageVariants as any}');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated variants casting in ${relPath}`);
});
