const fs = require('fs');

const allLinks = JSON.parse(fs.readFileSync('scratch/links_extracted.json', 'utf8'));

const targets = {
  'Paper-2': {
    options: ['Option-1B'], // for Option 2B
    years: ['2024', '2023', '2022', 'Specimen']
  },
  'Paper-3': {
    options: ['Option-1A', 'Option-1D'], // for Option 3A, 3D
    years: ['2024', '2023', '2022', '2021', 'Specimen']
  },
  'Paper-4': {
    options: ['Option-1C'], // for Option 4C
    years: ['2024', '2023', '2022', 'Specimen']
  }
};

for (const [paper, spec] of Object.entries(targets)) {
  console.log(`\n=== Matches for ${paper} ===`);
  const urls = allLinks[paper] || [];
  
  const matches = urls.filter(url => {
    // Check if it belongs to one of the target options
    const hasOpt = spec.options.some(opt => url.includes(`/${opt}/`));
    if (!hasOpt) return false;
    
    // Check if it matches any of the target years
    const hasYear = spec.years.some(yr => url.includes(yr));
    return hasYear;
  });
  
  console.log(`Found ${matches.length} matching files:`);
  matches.forEach(m => console.log(`  * ${m}`));
}
