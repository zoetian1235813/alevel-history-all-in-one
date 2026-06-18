import { germanyData } from "./src/data/units/germany";
import { chinaData } from "./src/data/units/china";
import { usaData } from "./src/data/units/usa";
import { coldWarData } from "./src/data/units/coldWar";
import { civilRightsData } from "./src/data/units/civilRights";
import { franceData } from "./src/data/units/france";

interface Slide {
  id: number;
  title: string;
  imagePlaceholder?: string;
  narrationScript?: string;
  points?: any[];
  teacherNote?: string;
  visualPrompt?: string;
}

interface Period {
  id: number;
  title: string;
  slides: Slide[];
}

interface Week {
  weekId: number;
  title: string;
  periods: Period[];
}

interface CourseData {
  title: string;
  weeks: Week[];
}

const courses: Record<string, CourseData> = {
  france: franceData as unknown as CourseData,
  germany: germanyData as unknown as CourseData,
  china: chinaData as unknown as CourseData,
  usa: usaData as unknown as CourseData,
  coldWar: coldWarData as unknown as CourseData,
  civilRights: civilRightsData as unknown as CourseData,
};

let failureCount = 0;

function logSuccess(message: string) {
  console.log(`\x1b[32m✔ ${message}\x1b[0m`);
}

function logWarning(message: string) {
  console.log(`\x1b[33m⚠ ${message}\x1b[0m`);
}

function logError(message: string, isLegacy: boolean = false) {
  if (isLegacy) {
    console.log(`\x1b[33m⚠ [LEGACY] ${message}\x1b[0m`);
  } else {
    console.log(`\x1b[31m✘ ${message}\x1b[0m`);
    failureCount++;
  }
}

console.log("==================================================");
console.log("   EDEXCEL HISTORY SYLLABUS DATA VALIDATOR       ");
console.log("==================================================");

for (const [courseName, courseData] of Object.entries(courses)) {
  const isLegacy = courseName === "france";
  console.log(`\nAnalyzing course: \x1b[36m${courseData.title || courseName}\x1b[0m (${courseName}.tsx)${isLegacy ? " [LEGACY]" : ""}`);
  
  if (!courseData.weeks || !Array.isArray(courseData.weeks) || courseData.weeks.length === 0) {
    logError("Course has no weeks defined!", isLegacy);
    continue;
  }
  
  courseData.weeks.forEach((week) => {
    console.log(`  - Week ${week.weekId}: "${week.title}"`);
    
    // Check 1: Deep Structure (Exactly 5 periods per week)
    if (!week.periods || !Array.isArray(week.periods)) {
      logError(`    Week ${week.weekId} has no periods array!`, isLegacy);
      return;
    }
    
    if (week.periods.length !== 5) {
      logError(`    Constraint Violation: Week ${week.weekId} has ${week.periods.length} periods (MUST be exactly 5)`, isLegacy);
    } else {
      logSuccess(`    Week has exactly 5 periods.`);
    }
    
    // Check 2: Slide Density (At least 10 slides per week)
    let totalSlides = 0;
    week.periods.forEach((period) => {
      if (period.slides && Array.isArray(period.slides)) {
        totalSlides += period.slides.length;
      }
    });
    
    if (totalSlides < 10) {
      logError(`    Constraint Violation: Week ${week.weekId} has only ${totalSlides} slides in total (MUST be at least 10)`, isLegacy);
    } else {
      logSuccess(`    Week has ${totalSlides} slides (>= 10).`);
    }
    
    // Check 3: Individual slide verification
    week.periods.forEach((period, pIdx) => {
      if (!period.slides || !Array.isArray(period.slides)) {
        logError(`    Period ${period.id || pIdx + 1} has no slides array!`, isLegacy);
        return;
      }
      
      period.slides.forEach((slide) => {
        const slideRef = `Week ${week.weekId} -> Period ${period.id} -> Slide ${slide.id} ("${slide.title}")`;
        
        // 3a. Title
        if (!slide.title || slide.title.trim() === "") {
          logError(`    Slide title is missing/empty: ${slideRef}`, isLegacy);
        }
        
        // 3b. Image URL validation
        if (!slide.imagePlaceholder) {
          logError(`    Slide imagePlaceholder is missing: ${slideRef}`, isLegacy);
        } else if (!slide.imagePlaceholder.startsWith("http://") && !slide.imagePlaceholder.startsWith("https://")) {
          logWarning(`    Slide image URL does not start with http/https: "${slide.imagePlaceholder}" in ${slideRef}`);
        }
        
        // 3c. Narration Script validation
        if (!slide.narrationScript || slide.narrationScript.trim() === "") {
          logError(`    Slide narrationScript is missing/empty: ${slideRef}`, isLegacy);
        } else if (slide.narrationScript.length < 50) {
          logWarning(`    Slide narrationScript is very short (${slide.narrationScript.length} chars): ${slideRef}`);
        }
        
        // 3d. Points validation (3+ points)
        if (!slide.points || !Array.isArray(slide.points)) {
          logError(`    Slide points array is missing: ${slideRef}`, isLegacy);
        } else if (slide.points.length < 3) {
          logError(`    Constraint Violation: Slide has only ${slide.points.length} points (MUST be at least 3): ${slideRef}`, isLegacy);
        }
        
        // 3e. Visual Prompt or Teacher Note
        const prompt = slide.visualPrompt || slide.teacherNote;
        if (!prompt || prompt.trim() === "") {
          logError(`    Slide has neither visualPrompt nor teacherNote: ${slideRef}`, isLegacy);
        }
      });
    });
  });
}

console.log("\n==================================================");
if (failureCount === 0) {
  console.log("\x1b[32m✔ SUCCESS: All newly enriched units complied and strictly adhered to syllabus constraints!\x1b[0m");
  process.exit(0);
} else {
  console.log(`\x1b[31m✘ FAILURE: Found ${failureCount} syllabus validation errors in the target units.\x1b[0m`);
  process.exit(1);
}
