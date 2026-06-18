const fs = require('fs');
const path = require('path');

const targetFiles = [
  'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/IGCSE.tsx',
  'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper1.tsx',
  'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper2.tsx',
  'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/pages/Paper3.tsx'
];

targetFiles.forEach(filePath => {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  console.log(`Processing file: ${path.basename(filePath)}`);

  // Regex to match writingGuide array blocks
  // Matches "writingGuide: [" and then balances bracket matching
  let index = 0;
  let matchesCount = 0;

  while (true) {
    const searchStr = 'writingGuide: [';
    const foundIndex = content.indexOf(searchStr, index);
    if (foundIndex === -1) break;

    // Balance brackets to find the end of the writingGuide array
    let openBrackets = 1;
    let endIndex = foundIndex + searchStr.length;
    while (openBrackets > 0 && endIndex < content.length) {
      if (content[endIndex] === '[') openBrackets++;
      else if (content[endIndex] === ']') openBrackets--;
      endIndex++;
    }

    const fullBlock = content.substring(foundIndex, endIndex);
    
    // Parse individual step objects inside the writingGuide array
    // A step object starts with { and ends with } and balances braces
    let steps = [];
    let searchIndex = searchStr.length;
    let modifiedBlock = searchStr;

    while (true) {
      const stepStartIndex = fullBlock.indexOf('{', searchIndex);
      if (stepStartIndex === -1 || stepStartIndex > fullBlock.length - 2) {
        modifiedBlock += fullBlock.substring(searchIndex);
        break;
      }

      // Balance braces to find the full step object
      let openBraces = 1;
      let stepEndIndex = stepStartIndex + 1;
      while (openBraces > 0 && stepEndIndex < fullBlock.length) {
        if (fullBlock[stepEndIndex] === '{') openBraces++;
        else if (fullBlock[stepEndIndex] === '}') openBraces--;
        stepEndIndex++;
      }

      const originalStepText = fullBlock.substring(stepStartIndex, stepEndIndex);
      
      // Extract title, instruction, hint
      const titleMatch = originalStepText.match(/title:\s*["'`]([^"'`]+)["'`]/);
      const instructionMatch = originalStepText.match(/instruction:\s*["'`]([^"'`]+)["'`]/);
      const hintMatch = originalStepText.match(/hint:\s*["'`]([^"'`]+)["'`]/);

      const title = titleMatch ? titleMatch[1] : '';
      const instruction = instructionMatch ? instructionMatch[1] : '';
      const hint = hintMatch ? hintMatch[1] : '';

      // Skip if template is already present in the original step object
      if (originalStepText.includes('template:')) {
        modifiedBlock += fullBlock.substring(searchIndex, stepEndIndex);
        searchIndex = stepEndIndex;
        continue;
      }

      // Generate a highly contextual template based on title and hints
      let template = "";
      const isIntro = title.toLowerCase().includes('intro') || title.toLowerCase().includes('deconstruct');
      const isConclusion = title.toLowerCase().includes('concl') || title.toLowerCase().includes('synthes');

      // Pull out high-quality historical entities from hint or instruction to insert in templates
      const keywords = [];
      const capsMatches = (instruction + " " + hint).match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b/g);
      if (capsMatches) {
        capsMatches.forEach(word => {
          if (!['A', 'I', 'The', 'And', 'Of', 'To', 'In', 'Is', 'On', 'For', 'With', 'As', 'By', 'This', 'Weimar', 'Treaty', 'Bolshevik', 'French', 'Russian', 'German', 'Tsarist', 'Reichstag', 'Brumaire', 'Directory'].includes(word)) {
            if (!keywords.includes(word) && keywords.length < 3) keywords.push(word);
          }
        });
      }

      const entity1 = keywords[0] || "[_____________________]";
      const entity2 = keywords[1] || "[_____________________]";

      if (isIntro) {
        template = `The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of ${entity1}, alternative interpretations suggest that the impact of ${entity2} was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence.`;
      } else if (isConclusion) {
        template = `In conclusion, while ${entity1} played a highly significant role in [_____________________], it was ultimately ${entity2} that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________].`;
      } else {
        // Body Paragraph
        const cleanTitle = title.replace(/^\d+\.\s*/, '').trim();
        template = `On one hand, it is compelling to argue that ${cleanTitle} was a critical factor. This is robustly supported by the evidence of ${entity1}, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by ${entity2}, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________].`;
      }

      // Reconstruct the step text to include the template key
      // Locate the closing brace of the step object and insert the template before it
      const lastBraceIndex = originalStepText.lastIndexOf('}');
      const indent = originalStepText.match(/\n\s*/);
      const indentText = indent ? indent[0] : '\n                ';
      
      const newStepText = originalStepText.substring(0, lastBraceIndex) + 
                          `,${indentText}template: ${JSON.stringify(template)}` + 
                          originalStepText.substring(lastBraceIndex);

      modifiedBlock += fullBlock.substring(searchIndex, stepStartIndex) + newStepText;
      searchIndex = stepEndIndex;
    }

    // Replace in content
    content = content.substring(0, foundIndex) + modifiedBlock + content.substring(endIndex);
    index = foundIndex + modifiedBlock.length;
    matchesCount++;
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully updated ${matchesCount} writing guides inside ${path.basename(filePath)}.`);
});
