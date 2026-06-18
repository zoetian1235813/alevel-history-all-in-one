const fs = require('fs');

const allLinks = JSON.parse(fs.readFileSync('scratch/links_extracted.json', 'utf8'));

console.log('--- All October papers in extracted links: ---');
for (const [paper, urls] of Object.entries(allLinks)) {
  const octUrls = urls.filter(u => u.toLowerCase().includes('october'));
  console.log(`${paper}: Found ${octUrls.length} October papers.`);
  octUrls.forEach(u => {
    // Only print if it contains 2021, 2022, 2023, 2024
    if (u.includes('2021') || u.includes('2022') || u.includes('2023') || u.includes('2024')) {
      console.log(`  * ${u}`);
    }
  });
}
