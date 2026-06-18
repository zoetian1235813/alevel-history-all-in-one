const fs = require('fs');

const contentFile = 'C:\\Users\\Zoe Tian\\.gemini\\antigravity\\brain\\f15423a1-e0ab-40cf-9f3d-f7f0b7452f19\\.system_generated\\steps\\406\\content.md';
const content = fs.readFileSync(contentFile, 'utf8');

const hrefRegex = /href=["']([^"']+)["']/gi;
let match;
const links = [];
while ((match = hrefRegex.exec(content)) !== null) {
  links.push(match[1]);
}

const pmtPaper1Urls = [...new Set(links)].filter(url => 
  url.includes('pmt.physicsandmathstutor.com/download/History/A-level/Past-Papers/Edexcel-IAL/Paper-1/')
);

console.log(`Total Paper 1 PDF URLs found: ${pmtPaper1Urls.length}`);

const breakdown = {};
pmtPaper1Urls.forEach(url => {
  const parts = url.split('/');
  // Find Option parts (e.g. Option-1A)
  const option = parts.find(p => p.startsWith('Option-'));
  if (option) {
    if (!breakdown[option]) breakdown[option] = [];
    breakdown[option].push(url);
  }
});

for (const [option, urls] of Object.entries(breakdown)) {
  console.log(`- ${option}: ${urls.length} files`);
  // Print first 5
  urls.slice(0, 5).forEach(url => console.log(`  * ${url}`));
}
