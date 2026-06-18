const fs = require('fs');
const path = require('path');

const files = ['Paper2.tsx', 'Paper3.tsx', 'Paper4.tsx'];
const pagesDir = path.join(__dirname, '..', 'src', 'pages');

files.forEach(file => {
  const filePath = path.join(pagesDir, file);
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Find all occurrences of pastPapers blocks
  // Since we want to map which pastPapers are in which options
  console.log(`\n=== Mapping ${file} ===`);
  
  // We can parse the file content using a regex or simple state machine
  // But a robust way is to find pastPapers array elements in optionsData
  // Let's do a simple regex search for pastPapers or id: "X" or year: "Y"
  let match;
  // Let's search for id: "optionId" like "2A", "2B" etc.
  const optionRegex = /"(2[A-D])":\s*\{|"([34][A-D])":\s*\{/g;
  const options = [];
  while ((match = optionRegex.exec(content)) !== null) {
    options.push({
      id: match[1] || match[2],
      index: match.index
    });
  }
  
  options.forEach((opt, idx) => {
    const start = opt.index;
    const end = (idx + 1 < options.length) ? options[idx + 1].index : content.length;
    const optContent = content.substring(start, end);
    
    // Find all pastPapers items in this option's content block
    // A past paper item has: id, year, question, link
    // e.g. id: "2B-1-1", year: "June 2024", question: "...", link: "..."
    const paperRegex = /id:\s*['"`]([^'"`]+)['"`],\s*year:\s*['"`]([^'"`]+)['"`],\s*question:\s*['"`]([\s\S]*?)['"`],\s*link:\s*['"`]([^'"`]+)['"`]/g;
    let pMatch;
    const papers = [];
    while ((pMatch = paperRegex.exec(optContent)) !== null) {
      papers.push({
        id: pMatch[1],
        year: pMatch[2],
        link: pMatch[4]
      });
    }
    console.log(`Option ${opt.id}: Found ${papers.length} past papers`);
    papers.forEach(p => {
      console.log(`  - ID: ${p.id}, Year: ${p.year}, Link: ${p.link}`);
    });
  });
});
