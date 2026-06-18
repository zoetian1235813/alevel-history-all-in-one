import fs from "fs";
import path from "path";
import https from "https";

const contentFile = 'C:\\Users\\Zoe Tian\\.gemini\\antigravity\\brain\\f15423a1-e0ab-40cf-9f3d-f7f0b7452f19\\.system_generated\\steps\\406\\content.md';
if (!fs.existsSync(contentFile)) {
  console.error("Content file not found!");
  process.exit(1);
}

const content = fs.readFileSync(contentFile, "utf8");

const hrefRegex = /href=["']([^"']+)["']/gi;
let match;
const links: string[] = [];
while ((match = hrefRegex.exec(content)) !== null) {
  links.push(match[1]);
}

// Extract unique PMT Paper 1 URLs
const pmtPaper1Urls = [...new Set(links)].filter(url => 
  url.includes('pmt.physicsandmathstutor.com/download/History/A-level/Past-Papers/Edexcel-IAL/Paper-1/')
);

// We want to download the 2024, 2023, and 2022 papers for Option-1A, Option-1B, Option-1C, Option-1D
const targetYears = ["2024", "2023", "2022"];
const targetUrls = pmtPaper1Urls.filter(url => {
  return targetYears.some(year => url.includes(year)) || url.includes("Specimen");
});

console.log(`Found ${pmtPaper1Urls.length} total Paper 1 papers.`);
console.log(`Selected ${targetUrls.length} papers from years: ${targetYears.join(", ")}`);

// Download helper function with redirects support
function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    
    const request = (targetUrl: string) => {
      https.get(targetUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      }, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          // Handle redirect
          if (response.headers.location) {
            request(response.headers.location);
            return;
          }
        }
        
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download: ${response.statusCode} for ${targetUrl}`));
          return;
        }
        
        response.pipe(file);
        
        file.on('finish', () => {
          file.close();
          resolve();
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    };
    
    request(url);
  });
}

async function startDownloads() {
  console.log("Starting batch downloads...");
  let count = 0;
  
  for (const url of targetUrls) {
    try {
      // Decode URL to handle spaces in filename
      const decodedUrl = decodeURIComponent(url);
      const urlParts = decodedUrl.split('/');
      
      const option = urlParts.find(p => p.startsWith('Option-')) || 'Other';
      const type = urlParts.includes('QP') ? 'QP' : urlParts.includes('MS') ? 'MS' : 'Other';
      const filename = urlParts[urlParts.length - 1];
      
      // Target directory in public/past-papers
      const dirPath = path.join('public', 'past-papers', 'paper-1', option, type);
      fs.mkdirSync(dirPath, { recursive: true });
      
      const destPath = path.join(dirPath, filename);
      
      console.log(`Downloading: ${filename} -> ${dirPath}`);
      await downloadFile(url, destPath);
      console.log(`  ✔ Successfully downloaded ${filename}`);
      count++;
      
      // Small pause to prevent rate limiting
      await new Promise(r => setTimeout(r, 800));
    } catch (err: any) {
      console.error(`  ❌ Failed to download ${url}:`, err.message);
    }
  }
  
  console.log(`\nBatch download completed! Successfully downloaded ${count} files.`);
}

startDownloads();
