const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, '../src/data/units/usa.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

// Identify Week 1 section bounds
const week1Start = content.indexOf('weekId: 1,');
const week2Start = content.indexOf('weekId: 2,');

if (week1Start === -1 || week2Start === -1) {
  console.error("Could not locate Week 1 or Week 2 section in usa.tsx");
  process.exit(1);
}

// Isolate Week 1 block
let week1Block = content.substring(week1Start, week2Start);

const mapping = {
  // Period 1
  "Intro: The End of Salutary Neglect (1763)": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Allan_Ramsay_%28artist%29_-_Portrait_of_George_III_-_WGA18994.jpg",
  "The Price of Empire": "https://upload.wikimedia.org/wikipedia/commons/e/e0/NorthAmerica1762-83.png",
  "The Proclamation of 1763": "https://upload.wikimedia.org/wikipedia/commons/e/e0/NorthAmerica1762-83.png",
  "The Sugar Act of 1764": "https://upload.wikimedia.org/wikipedia/commons/e/e9/George_Grenville_%281712%E2%80%931770%29_by_William_Hoare_%281707-1792%29.jpg",
  "The Currency Act of 1764": "https://upload.wikimedia.org/wikipedia/commons/7/7b/US-Colonial_%28PA-115%29-Pennsylvania-18_Jun_1764.jpg",
  "Writs of Assistance": "https://upload.wikimedia.org/wikipedia/commons/e/e0/John_Locke.jpg",
  "Ideological Roots & James Otis": "https://upload.wikimedia.org/wikipedia/commons/8/86/James_Otis_Jr._1755.jpg",
  "Exam Focus: The End of Salutary Neglect (1763)": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Quill_pen1.jpg",

  // Period 2
  "Intro: The Stamp Act Crisis (1765-1766)": "https://upload.wikimedia.org/wikipedia/commons/e/e0/1765_BostoniansReadingStampAct.png",
  "The Stamp Act of 1765": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Proof_sheet_of_one_penny_stamps_Stamp_Act_1765.jpg",
  "The Sons of Liberty": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Philip_Dawe_%28attributed%29%2C_The_Bostonians_Paying_the_Excise-man%2C_or_Tarring_and_Feathering_%281774%29.jpg",
  "Virginia Resolves & Patrick Henry": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Patrick_Henry_Rothermel.jpg",
  "The Stamp Act Congress": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Federal_Hall%2C_Wall_Street%2C_1789.jpg",
  "Economic Non-Importation": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Burning_of_Stamp_Act_cph.3b53085.jpg",
  "The Repeal & Declaratory Act": "https://upload.wikimedia.org/wikipedia/commons/0/05/Stamp_Act_Repeal%27d.jpg",
  "Exam Focus: The Stamp Act Crisis (1765-1766)": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Quill_pen1.jpg",

  // Period 3
  "Intro: Townshend Duties & Boston Massacre (1767-1770)": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Boston_Massacre_high-res.jpg",
  "The Townshend Acts": "https://upload.wikimedia.org/wikipedia/commons/2/2c/CharlesTownshend.jpg",
  "Letters from a Farmer": "https://upload.wikimedia.org/wikipedia/commons/b/ba/John_Dickinson_portrait.jpg",
  "The Circular Letter Controversy": "https://upload.wikimedia.org/wikipedia/commons/2/25/Samuel_Adams_by_John_Singleton_Copley.jpg",
  "The Liberty Affair of 1768": "https://upload.wikimedia.org/wikipedia/commons/a/ad/John_Hancock_painting.jpg",
  "The Boston Occupation": "https://upload.wikimedia.org/wikipedia/commons/e/e0/A_view_of_the_Town_of_Boston_in_New_England_and_British_ships_of_war_landing_their_troops%2C_1768_-_DPLA_-_4ed4e8f50042094f750ac013412bb26d.jpg",
  "The Boston Massacre": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Boston_Massacre_high-res.jpg",
  "Exam Focus: Townshend Duties & Boston Massacre (1767-1770)": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Quill_pen1.jpg",

  // Period 4
  "Intro: Tea Act & Intolerable Acts (1773-1774)": "https://upload.wikimedia.org/wikipedia/commons/e/e9/The_destruction_of_tea_at_Boston_Harbor.jpg",
  "The Gaspee Affair of 1772": "https://upload.wikimedia.org/wikipedia/commons/1/15/Gaspee_Affair.jpg",
  "Committees of Correspondence": "https://upload.wikimedia.org/wikipedia/commons/2/25/Samuel_Adams_by_John_Singleton_Copley.jpg",
  "The Tea Act of 1773": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Boston_Tea_Party_Currier_colored.jpg",
  "The Boston Tea Party": "https://upload.wikimedia.org/wikipedia/commons/e/e9/The_destruction_of_tea_at_Boston_Harbor.jpg",
  "The Coercive Acts of 1774": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Philip_Dawe_%28attributed%29%2C_The_Bostonians_Paying_the_Excise-man%2C_or_Tarring_and_Feathering_%281774%29.jpg",
  "The Quebec Act of 1774": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Quebec_Act_1774_map.png",
  "Exam Focus: Tea Act & Intolerable Acts (1773-1774)": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Quill_pen1.jpg",

  // Period 5
  "Intro: 1st Continental Congress & Lexington (1774-1775)": "https://upload.wikimedia.org/wikipedia/commons/a/a6/CarpentersHall00.jpg",
  "First Continental Congress": "https://upload.wikimedia.org/wikipedia/commons/a/a6/CarpentersHall00.jpg",
  "Patrick Henry's Speech": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Patrick_Henry_Rothermel.jpg",
  "The Midnight Ride": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Midnight_Ride_of_Paul_Revere_by_Edward_Mason_Eggleston.jpg",
  "Lexington: First Shots": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Battle_of_Lexington_by_Nicolas_Ponce.jpg",
  "The Battle of Concord": "https://upload.wikimedia.org/wikipedia/commons/9/90/Concord_Retreat.png",
  "The Battle of Bunker Hill": "https://upload.wikimedia.org/wikipedia/commons/9/91/The_death_of_general_warren_at_the_battle_of_bunker_hill.jpg",
  "Exam Focus: 1st Continental Congress & Lexington (1774-1775)": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Quill_pen1.jpg"
};

let replacedCount = 0;

for (const [title, imageUrl] of Object.entries(mapping)) {
  // Match title and imagePlaceholder pattern safely, allowing for single/double quotes, spaces, newlines
  const regex = new RegExp(`(title:\\s*["']${title.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}["'],\\s*imagePlaceholder:\\s*["'])([^"']*)(["'])`, 'g');
  if (regex.test(week1Block)) {
    week1Block = week1Block.replace(regex, `$1${imageUrl}$3`);
    replacedCount++;
  } else {
    console.warn(`WARNING: Could not find or replace slide with title "${title}"`);
  }
}

// Assemble the final file content
const newContent = content.substring(0, week1Start) + week1Block + content.substring(week2Start);
fs.writeFileSync(targetFile, newContent, 'utf8');

console.log(`Successfully mapped and replaced ${replacedCount} slide images in Week 1 of usa.tsx.`);
