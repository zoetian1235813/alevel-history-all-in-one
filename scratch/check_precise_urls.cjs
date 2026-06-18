const fs = require('fs');

const allLinks = JSON.parse(fs.readFileSync('scratch/links_extracted.json', 'utf8'));

// Check for Paper 2 Option 1B
console.log('--- Paper 2 Option 1B matches: ---');
allLinks['Paper-2'].filter(u => u.includes('/Option-1B/')).forEach(u => {
  if (u.includes('2024') || u.includes('2023') || u.includes('2022') || u.includes('Specimen')) {
    console.log(u);
  }
});

// Check for Paper 3 Option 1A
console.log('\n--- Paper 3 Option 1A matches: ---');
allLinks['Paper-3'].filter(u => u.includes('/Option-1A/')).forEach(u => {
  if (u.includes('2024') || u.includes('2023') || u.includes('2022') || u.includes('2021') || u.includes('Specimen')) {
    console.log(u);
  }
});

// Check for Paper 3 Option 1D
console.log('\n--- Paper 3 Option 1D matches: ---');
allLinks['Paper-3'].filter(u => u.includes('/Option-1D/')).forEach(u => {
  if (u.includes('2024') || u.includes('2023') || u.includes('2022') || u.includes('2021') || u.includes('Specimen')) {
    console.log(u);
  }
});

// Check for Paper 4 Option 1C
console.log('\n--- Paper 4 Option 1C matches: ---');
allLinks['Paper-4'].filter(u => u.includes('/Option-1C/')).forEach(u => {
  if (u.includes('2024') || u.includes('2023') || u.includes('2022') || u.includes('Specimen')) {
    console.log(u);
  }
});
