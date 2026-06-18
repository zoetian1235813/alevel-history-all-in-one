const fs = require('fs');
const allLinks = JSON.parse(fs.readFileSync('scratch/links_extracted.json', 'utf8'));

const paper2Option1B = allLinks['Paper-2'].filter(u => u.includes('/Option-1B/'));
console.log('--- Paper 2 Option 1B URLs: ---');
paper2Option1B.forEach(u => console.log(u));

const paper3Option1A = allLinks['Paper-3'].filter(u => u.includes('/Option-1A/'));
console.log('\n--- Paper 3 Option 1A URLs: ---');
paper3Option1A.forEach(u => console.log(u));

const paper3Option1D = allLinks['Paper-3'].filter(u => u.includes('/Option-1D/'));
console.log('\n--- Paper 3 Option 1D URLs: ---');
paper3Option1D.forEach(u => console.log(u));

const paper4Option1C = allLinks['Paper-4'].filter(u => u.includes('/Option-1C/'));
console.log('\n--- Paper 4 Option 1C URLs: ---');
paper4Option1C.forEach(u => console.log(u));
