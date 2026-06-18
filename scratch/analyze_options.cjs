const fs = require('fs');

const allLinks = JSON.parse(fs.readFileSync('scratch/links_extracted.json', 'utf8'));

for (const [paper, urls] of Object.entries(allLinks)) {
  console.log(`\n=== Analysis of ${paper} ===`);
  const options = {};
  urls.forEach(url => {
    // Extract Option part from url
    const optionMatch = url.match(/Option-[^/]+/);
    const opt = optionMatch ? optionMatch[0] : 'None';
    if (!options[opt]) options[opt] = [];
    options[opt].push(url);
  });
  
  for (const [opt, list] of Object.entries(options)) {
    console.log(`  Option: ${opt} (${list.length} files)`);
    // Print first 3 and last 3
    if (list.length <= 6) {
      list.forEach(u => console.log(`    * ${u}`));
    } else {
      list.slice(0, 3).forEach(u => console.log(`    * ${u}`));
      console.log(`    * ...`);
      list.slice(-3).forEach(u => console.log(`    * ${u}`));
    }
  }
}
