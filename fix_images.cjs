const fs = require('fs');

const goodImages = [
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1590845947376-2638caa89309?auto=format&fit=crop&q=80&w=1000'
];

function processFile(filename) {
    if (!fs.existsSync(filename)) return;
    let content = fs.readFileSync(filename, 'utf8');
    let imgIndex = 0;
    
    // Support either "imagePlaceholder" or imagePlaceholder:
    const regex = /"?imagePlaceholder"?:\s*"https:\/\/commons\.wikimedia\.org[^"]+"/g;
    
    const count = (content.match(regex) || []).length;
    
    content = content.replace(regex, (match) => {
        // preserve the quotes around the key if they exist
        const hasQuotes = match.startsWith('"');
        const keyPart = hasQuotes ? '"imagePlaceholder"' : 'imagePlaceholder';
        const val = goodImages[imgIndex % goodImages.length];
        imgIndex++;
        return `${keyPart}: "${val}"`;
    });

    fs.writeFileSync(filename, content);
    console.log(`Replaced ${count} in ${filename}`);
}

processFile('src/data/france_expanded.tsx');
processFile('src/pages/Slides.tsx');
