import fs from 'fs';
import path from 'path';

const filesToUpdate = [
  {
    filePath: 'src/pages/Paper2.tsx',
    paperNum: 2,
    targetLink: 'https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-2/'
  },
  {
    filePath: 'src/pages/Paper3.tsx',
    paperNum: 3,
    targetLink: 'https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/'
  },
  {
    filePath: 'src/pages/Paper4.tsx',
    paperNum: 4,
    targetLink: 'https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-4/'
  }
];

filesToUpdate.forEach(item => {
  const fullPath = path.join(process.cwd(), item.filePath);
  if (!fs.existsSync(fullPath)) {
    console.error(`File not found: ${fullPath}`);
    return;
  }
  
  let content = fs.readFileSync(fullPath, 'utf8');
  let searchIndex = 0;
  let count = 0;
  
  console.log(`\n=== Updating ${item.filePath} ===`);
  
  while (true) {
    const linkIndex = content.indexOf(item.targetLink, searchIndex);
    if (linkIndex === -1) break;
    
    // Look backwards to find the nearest "year" field
    const searchSlice = content.substring(0, linkIndex);
    const yearIndex = searchSlice.lastIndexOf("year:");
    if (yearIndex === -1) {
      searchIndex = linkIndex + item.targetLink.length;
      continue;
    }
    
    // Extract year string between quotes
    const yearText = searchSlice.substring(yearIndex, linkIndex);
    const yearMatch = yearText.match(/year:\s*['"`]([^'"`]+)['"`]/);
    if (!yearMatch) {
      searchIndex = linkIndex + item.targetLink.length;
      continue;
    }
    
    const yearStr = yearMatch[1]; // e.g. "June 2024" or "Oct 2023"
    
    // Look backwards to find the nearest "id" field to determine the Option
    const idIndex = searchSlice.lastIndexOf("id:", yearIndex);
    let opt = "";
    if (idIndex !== -1) {
      const idText = searchSlice.substring(idIndex, yearIndex);
      const idMatch = idText.match(/id:\s*['"`]([^'"`]+)['"`]/);
      if (idMatch) {
        const idVal = idMatch[1]; // e.g. "2B-1-1" or "3A-1-1"
        const optMatch = idVal.match(/[234][A-D]/);
        if (optMatch) {
          opt = optMatch[0]; // e.g. "2B", "3A", "3D", "4C"
        }
      }
    }
    
    if (!opt) {
      searchIndex = linkIndex + item.targetLink.length;
      continue;
    }
    
    // Map year string to standard file month name
    let month = "";
    let year = "";
    let isOct2023 = false;
    
    if (yearStr.startsWith("June")) {
      month = "June";
      year = yearStr.split(" ")[1];
    } else if (yearStr.startsWith("Jan")) {
      month = "January";
      year = yearStr.split(" ")[1];
    } else if (yearStr.startsWith("Oct") || yearStr.startsWith("October")) {
      // Oct 2023 is replaced by January 2024 locally
      month = "January";
      year = "2024";
      isOct2023 = true;
    } else if (yearStr.startsWith("Specimen")) {
      month = "Specimen";
      year = "";
    }
    
    if (!month) {
      searchIndex = linkIndex + item.targetLink.length;
      continue;
    }
    
    let filename = "";
    if (month === "Specimen") {
      filename = `Specimen (IAL) QP ${opt}.pdf`;
    } else {
      filename = `${month} ${year} (IAL) QP ${opt}.pdf`;
    }
    
    const localLink = `/past-papers/paper-${item.paperNum}/Option-${opt}/QP/${filename}`;
    
    // Make the replacement
    const before = content.substring(0, linkIndex);
    const after = content.substring(linkIndex + item.targetLink.length);
    
    content = before + localLink + after;
    console.log(`Updated: id ${opt} -> year "${yearStr}" -> replaced with local: ${localLink}`);
    count++;
    
    // If it was Oct 2023, also update the year metadata text to "Jan 2024" or "January 2024" so it aligns in the UI!
    if (isOct2023) {
      // Find the "year: 'Oct 2023'" text within searchSlice and replace it
      const beforeYear = content.substring(0, yearIndex);
      const afterYear = content.substring(yearIndex);
      // Replace the first occurrence of Oct 2023 in afterYear (which is the one we just matched)
      const replacedAfterYear = afterYear.replace(/year:\s*['"`](Oct 2023|October 2023)['"`]/, "year: 'Jan 2024'");
      content = beforeYear + replacedAfterYear;
      console.log(`  └─ Updated year metadata from "${yearStr}" to "Jan 2024"`);
    }
    
    // Advance searchIndex past the replacement
    searchIndex = before.length + localLink.length;
  }
  
  // Custom update for 3D-3-2 (Oct 2021) in Paper3.tsx
  if (item.paperNum === 3) {
    const targetId = 'id: "3D-3-2"';
    const idIdx = content.indexOf(targetId);
    if (idIdx !== -1) {
      // Find the next link: "#" field in this pastPaper block
      const subContent = content.substring(idIdx);
      const linkIdx = subContent.indexOf('link: "#"');
      if (linkIdx !== -1 && linkIdx < 500) { // Keep search scope local to the object
        const targetStr = 'link: "#"';
        const replacementStr = 'link: "/past-papers/paper-3/Option-3D/QP/June 2021 (IAL) QP 3D.pdf"';
        
        const beforeLink = content.substring(0, idIdx + linkIdx);
        const afterLink = content.substring(idIdx + linkIdx + targetStr.length);
        content = beforeLink + replacementStr + afterLink;
        
        // Also update the year metadata to "June 2021"
        const yearMatch = content.substring(0, idIdx + linkIdx).lastIndexOf('year:');
        if (yearMatch !== -1 && idIdx - yearMatch < 200) {
          const beforeYear = content.substring(0, yearMatch);
          const afterYear = content.substring(yearMatch);
          const replacedAfterYear = afterYear.replace(/year:\s*['"`](Oct 2021|October 2021)['"`]/, "year: 'June 2021'");
          content = beforeYear + replacedAfterYear;
        }
        
        console.log('Special Updated: id 3D-3-2 -> replaced link: "#" with local: June 2021 QP 3D.pdf, updated year to June 2021');
        count++;
      }
    }
  }
  
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Finished ${item.filePath}: Updated ${count} occurrences.`);
});
