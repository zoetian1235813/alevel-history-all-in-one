const https = require('https');
const fs = require('fs');

const url = 'https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-2/';

https.get(url, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  }
}, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  let data = '';
  res.on('data', chunk => { data += chunk; });
  res.on('end', () => {
    console.log(`Received ${data.length} bytes.`);
    fs.writeFileSync('scratch/paper2_raw.html', data);
    // Find all links
    const matches = data.match(/href=["']([^"']+\.pdf)["']/gi);
    console.log(`Found ${(matches || []).length} PDF links in HTML.`);
  });
}).on('error', (err) => {
  console.error('Error fetching: ', err);
});
