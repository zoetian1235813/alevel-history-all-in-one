import fs from "fs";

const paper1Path = "./src/pages/Paper1.tsx";
if (!fs.existsSync(paper1Path)) {
  console.error("Paper1.tsx not found!");
  process.exit(1);
}

let content = fs.readFileSync(paper1Path, "utf8");

// We search for all occurrences of the generic link
const targetLink = "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-1/";

let searchIndex = 0;
let count = 0;

while (true) {
  const linkIndex = content.indexOf(targetLink, searchIndex);
  if (linkIndex === -1) break;
  
  // Look backwards to find the nearest "year" field
  // We look for year: "..." or year: '...' or year: `...`
  const searchSlice = content.substring(0, linkIndex);
  
  // Find nearest "year:" text
  const yearIndex = searchSlice.lastIndexOf("year:");
  if (yearIndex === -1) {
    searchIndex = linkIndex + targetLink.length;
    continue;
  }
  
  // Extract year string between quotes
  const yearText = searchSlice.substring(yearIndex, linkIndex);
  const yearMatch = yearText.match(/year:\s*['"`]([^'"`]+)['"`]/);
  if (!yearMatch) {
    searchIndex = linkIndex + targetLink.length;
    continue;
  }
  
  const yearStr = yearMatch[1]; // e.g. "June 2024" or "Oct 2023"
  
  // Look backwards to find the nearest "id" field to determine the Option (1A, 1B, 1C, 1D)
  const idIndex = searchSlice.lastIndexOf("id:", yearIndex);
  let opt = "";
  if (idIndex !== -1) {
    const idText = searchSlice.substring(idIndex, yearIndex);
    const idMatch = idText.match(/id:\s*['"`]([^'"`]+)['"`]/);
    if (idMatch) {
      const idVal = idMatch[1]; // e.g. "1C-1-1" or "1A-1-2"
      const optMatch = idVal.match(/1[A-D]/);
      if (optMatch) {
        opt = optMatch[0];
      }
    }
  }
  
  if (!opt) {
    // Fallback: search backwards for "Option-[1A-1D]" or Option block
    // We can also extract Option by looking at which section of the file we are in
    searchIndex = linkIndex + targetLink.length;
    continue;
  }
  
  // Map year string to standard file month name
  let month = "";
  let year = "";
  if (yearStr.startsWith("June")) {
    month = "June";
    year = yearStr.split(" ")[1];
  } else if (yearStr.startsWith("Jan")) {
    month = "January";
    year = yearStr.split(" ")[1];
  } else if (yearStr.startsWith("Oct")) {
    month = "October";
    year = yearStr.split(" ")[1];
  } else if (yearStr.startsWith("Specimen")) {
    month = "Specimen";
    year = "";
  }
  
  if (!month) {
    searchIndex = linkIndex + targetLink.length;
    continue;
  }
  
  let filename = "";
  if (month === "Specimen") {
    filename = `Specimen (IAL) QP ${opt}.pdf`;
  } else {
    filename = `${month} ${year} (IAL) QP ${opt}.pdf`;
  }
  
  const localLink = `/past-papers/paper-1/Option-${opt}/QP/${filename}`;
  
  // Make the replacement in content
  // We want to replace precisely the link we found
  const before = content.substring(0, linkIndex);
  const after = content.substring(linkIndex + targetLink.length);
  
  content = before + localLink + after;
  console.log(`Updated link for id at index ${idIndex}: ${opt} -> ${yearStr} -> ${localLink}`);
  count++;
  
  // Advance searchIndex past the replacement
  searchIndex = before.length + localLink.length;
}

fs.writeFileSync(paper1Path, content, "utf8");
console.log(`Successfully updated ${count} links in Paper1.tsx!`);
