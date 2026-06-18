const fs = require('fs');
const path = require('path');

const dir = './src/data/units';
const files = ['germany.tsx', 'china.tsx', 'usa.tsx', 'coldWar.tsx', 'civilRights.tsx'];

files.forEach(f => {
  const filePath = path.join(dir, f);
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${f}`);
    return;
  }
  
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`\n=================== ${f} ===================`);
  console.log(`Size: ${(content.length / 1024).toFixed(2)} KB`);
  
  let weekId = null;
  let weekTitle = '';
  let currentPeriod = null;
  let totalWeeks = [];
  
  const lines = content.split('\n');
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('weekId:')) {
      if (weekId !== null) {
        if (currentPeriod) {
          totalWeeks[totalWeeks.length - 1].periods.push(currentPeriod);
          currentPeriod = null;
        }
      }
      const match = line.match(/weekId:\s*(\d+)/);
      weekId = match ? parseInt(match[1]) : null;
      weekTitle = '';
      totalWeeks.push({ weekId, title: '', periods: [] });
    }
    if (line.includes('title:') && weekId !== null && weekTitle === '' && line.includes('Week')) {
      const match = line.match(/title:\s*['"`]([^'"`]+)['"`]/);
      if (match) {
        weekTitle = match[1];
        totalWeeks[totalWeeks.length - 1].title = weekTitle;
      }
    }
    if (line.includes('objective:')) {
      if (currentPeriod) {
        totalWeeks[totalWeeks.length - 1].periods.push(currentPeriod);
      }
      let pTitle = 'Unknown Period';
      for (let j = Math.max(0, i-6); j < i; j++) {
        if (lines[j].includes('title:') && lines[j].includes('L')) {
          const m = lines[j].match(/title:\s*['"`]([^'"`]+)['"`]/);
          if (m) pTitle = m[1];
        }
      }
      currentPeriod = { title: pTitle, slides: 0, narrations: 0, prompts: 0 };
    }
    if (line.includes('imagePlaceholder:') || line.includes('points:')) {
      if (currentPeriod) currentPeriod.slides++;
    }
    if (line.includes('narrationScript:')) {
      if (currentPeriod) currentPeriod.narrations++;
    }
    if (line.includes('visualPrompt:')) {
      if (currentPeriod) currentPeriod.prompts++;
    }
  }
  if (currentPeriod && totalWeeks.length > 0) {
    totalWeeks[totalWeeks.length - 1].periods.push(currentPeriod);
  }
  
  totalWeeks.forEach(w => {
    console.log(`- Week ${w.weekId}: ${w.title}`);
    console.log(`  Total Periods: ${w.periods.length}`);
    w.periods.forEach((p, idx) => {
      console.log(`    * Period ${idx+1}: ${p.title} (${p.slides} slides, ${p.narrations} narrations, ${p.prompts} prompts)`);
    });
  });
});
