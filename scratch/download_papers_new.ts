import fs from 'fs';
import path from 'path';
import https from 'https';

const linksFile = 'scratch/links_extracted.json';
if (!fs.existsSync(linksFile)) {
  console.error("Links file not found!");
  process.exit(1);
}

const allLinks = JSON.parse(fs.readFileSync(linksFile, 'utf8'));

// Define our download task queue
interface DownloadTask {
  url: string;
  destPath: string;
  filename: string;
}

const tasks: DownloadTask[] = [];

// Helper to add tasks for a specific paper and option mapping
function enqueueTasks(
  paperKey: string,
  pmtOption: string,
  localOption: string,
  localPaperDir: string,
  years: string[]
) {
  const urls: string[] = allLinks[paperKey] || [];
  
  // Filter urls for the specified PMT Option and target years
  const targetUrls = urls.filter(url => {
    const hasOpt = url.includes(`/${pmtOption}/`);
    const hasYear = years.some(yr => url.includes(yr));
    return hasOpt && hasYear;
  });

  console.log(`Paper: ${paperKey}, Option: ${pmtOption} -> ${localOption}. Found ${targetUrls.length} PDFs for years [${years.join(', ')}].`);

  targetUrls.forEach(url => {
    // Decode url
    const decodedUrl = decodeURIComponent(url);
    const urlParts = decodedUrl.split('/');
    let filename = urlParts[urlParts.length - 1];

    // Determine type (QP or MS)
    const type = urlParts.includes('QP') ? 'QP' : urlParts.includes('MS') ? 'MS' : 'Other';
    
    // Rename option suffix in filename from PMT's suffix to local option suffix
    // e.g. "June 2024 (IAL) QP 1B.pdf" -> "June 2024 (IAL) QP 2B.pdf"
    const pmtSuffix = pmtOption.replace('Option-', ''); // "1B"
    const localSuffix = localOption.replace('Option-', ''); // "2B"
    
    if (filename.includes(pmtSuffix)) {
      filename = filename.replace(pmtSuffix, localSuffix);
    }

    const dirPath = path.join('public', 'past-papers', localPaperDir, localOption, type);
    const destPath = path.join(dirPath, filename);

    tasks.push({
      url,
      destPath,
      filename
    });
  });
}

// 1. Paper 2 Option 1B -> Option 2B (years: 2024, 2023, 2022, Specimen)
enqueueTasks('Paper-2', 'Option-1B', 'Option-2B', 'paper-2', ['2024', '2023', '2022', 'Specimen']);

// 2. Paper 3 Option 1A -> Option 3A (years: 2024, 2023, 2022, Specimen)
enqueueTasks('Paper-3', 'Option-1A', 'Option-3A', 'paper-3', ['2024', '2023', '2022', 'Specimen']);

// 3. Paper 3 Option 1D -> Option 3D (years: 2024, 2023, 2022, 2021, Specimen)
enqueueTasks('Paper-3', 'Option-1D', 'Option-3D', 'paper-3', ['2024', '2023', '2022', '2021', 'Specimen']);

// 4. Paper 4 Option 1C -> Option 4C (years: 2024, 2023, 2022, Specimen)
enqueueTasks('Paper-4', 'Option-1C', 'Option-4C', 'paper-4', ['2024', '2023', '2022', 'Specimen']);

console.log(`\nTotal download tasks enqueued: ${tasks.length}`);

// Download helper function with redirect support
function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // Ensure folder exists
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    
    const file = fs.createWriteStream(dest);
    
    const request = (targetUrl: string) => {
      https.get(targetUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      }, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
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
  console.log("Starting batch downloads for Papers 2, 3, and 4...");
  let count = 0;
  
  for (const task of tasks) {
    try {
      console.log(`[${count + 1}/${tasks.length}] Downloading: ${task.filename}`);
      await downloadFile(task.url, task.destPath);
      console.log(`  ✔ Successfully downloaded ${task.filename}`);
      count++;
      
      // Pause to avoid rate limits
      await new Promise(r => setTimeout(r, 800));
    } catch (err: any) {
      console.error(`  ❌ Failed to download ${task.url}:`, err.message);
    }
  }
  
  console.log(`\nBatch download completed! Successfully downloaded ${count} of ${tasks.length} files.`);
}

startDownloads();
