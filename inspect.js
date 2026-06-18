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
  
  // We will load the file as a module using a quick and dirty way or just parse it as text
  // Let's parse it as text to count weeks, periods, and slides, and check for fields.
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`\n=================== ${f} ===================`);
  console.log(`Size: ${(content.length / 1024).toFixed(2)} KB`);
  
  // Simple custom parser to find week title, period count, slide count, and check for narrationScript / visualPrompt
  let currentWeek = null;
  let currentPeriod = null;
  
  const lines = content.split('\n');
  let weeksCount = 0;
  let periodsInWeek = 0;
  let slidesInPeriod = 0;
  let totalSlidesInWeek = 0;
  let totalWeeks = [];
  
  // Let's run a simplified scan
  let weekId = null;
  let weekTitle = '';
  let periodTitle = '';
  let slidesCount = 0;
  let narrationCount = 0;
  let promptCount = 0;
  let periods = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('weekId:')) {
      if (weekId !== null) {
        totalWeeks.push({ weekId, title: weekTitle, periods: [...periods] });
      }
      const match = line.match(/weekId:\s*(\d+)/);
      weekId = match ? parseInt(match[1]) : null;
      weekTitle = '';
      periods = [];
    }
    if (line.includes('title:') && weekId !== null && weekTitle === '' && line.includes('Week')) {
      const match = line.match(/title:\s*['"`]([^'"`]+)['"`]/);
      if (match) weekTitle = match[1];
    }
    if (line.includes('id:') && line.includes('title:') && line.includes('L')) {
      // Period title
    }
    if (line.includes('objective:')) {
      // New period started
      if (currentPeriod) {
        periods.push(currentPeriod);
      }
      // Extract period title from lines around
      let pTitle = 'Unknown Period';
      for (let j = Math.max(0, i-5); j < i; j++) {
        if (lines[j].includes('title:') && lines[j].includes('L')) {
          const m = lines[j].match(/title:\s*['"`]([^'"`]+)['"`]/);
          if (m) pTitle = m[1];
        }
      }
      currentPeriod = { title: pTitle, slides: 0, narrations: 0, prompts: 0 };
    }
    if (line.includes('imagePlaceholder:') || line.includes('points:')) {
      // Inside a slide
      if (currentPeriod) currentPeriod.slides++;
    }
    if (line.includes('narrationScript:')) {
      if (currentPeriod) currentPeriod.narrations++;
    }
    if (line.includes('visualPrompt:')) {
      if (currentPeriod) currentPeriod.prompts++;
    }
  }
  if (currentPeriod) {
    periods.push(currentPeriod);
  }
  if (weekId !== null) {
    totalWeeks.push({ weekId, title: weekTitle, periods: [...periods] });
  }
  
  totalWeeks.forEach(w => {
    console.log(`- Week ${w.weekId}: ${w.title}`);
    console.log(`  Total Periods: ${w.periods.length}`);
    w.periods.forEach((p, idx) => {
      console.log(`    * Period ${idx+1}: ${p.title} (${p.slides} slides, ${p.narrations} narrations, ${p.prompts} prompts)`);
    });
  });
});
