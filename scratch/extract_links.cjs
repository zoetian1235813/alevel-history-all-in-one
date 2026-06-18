const https = require('https');
const fs = require('fs');
const path = require('path');

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    }, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to fetch page ${url}: Status ${res.statusCode}`));
        return;
      }
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function run() {
  const papers = [
    { num: 2, url: 'https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-2/' },
    { num: 3, url: 'https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/' },
    { num: 4, url: 'https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-4/' }
  ];

  const allLinks = {};

  for (const paper of papers) {
    console.log(`Fetching HTML for Paper ${paper.num}...`);
    try {
      const html = await fetchPage(paper.url);
      console.log(`Success! Fetched ${html.length} bytes for Paper ${paper.num}.`);
      
      const hrefRegex = /href=["']([^"']+\.pdf)["']/gi;
      let match;
      const pdfs = [];
      while ((match = hrefRegex.exec(html)) !== null) {
        pdfs.push(match[1]);
      }
      
      const uniquePdfs = [...new Set(pdfs)];
      console.log(`Found ${uniquePdfs.length} unique PDF links.`);
      
      allLinks[`Paper-${paper.num}`] = uniquePdfs;
      
      // Let's print some sample links
      console.log(`Sample PDF links for Paper ${paper.num}:`);
      uniquePdfs.slice(0, 5).forEach(link => {
        console.log(`  * ${link}`);
      });
    } catch (err) {
      console.error(`Failed to process Paper ${paper.num}:`, err);
    }
  }

  fs.writeFileSync('scratch/links_extracted.json', JSON.stringify(allLinks, null, 2));
  console.log(`Saved extracted links to scratch/links_extracted.json`);
}

run();
