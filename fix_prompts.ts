import fs from "fs";
import path from "path";

const usaFile = "./src/data/units/usa.tsx";
const coldWarFile = "./src/data/units/coldWar.tsx";

const usaPrompts: Record<string, string> = {
  "The Stamp Act": "An 18th-century protest scene. Furious American colonists burning tax stamps in a bonfire on a muddy street. British colonial officers watch anxiously from the steps of a brick building. High contrast, atmospheric, dramatic torchlight.",
  "The Sons of Liberty": "A secret nighttime meeting of American patriots. Men in tricorn hats and waistcoats huddled around a wooden table in a dimly lit tavern, debating and signing a declaration. Warm candlelight, dense shadows, revolutionary drama.",
  "The Townshend Acts": "A busy Boston harbor in the 1760s. British custom officers in red coats inspecting barrels of tea and crates of glass unloaded from a wooden sailing ship. Angry merchants gesturing aggressively. Authentic, detailed historical setting.",
  "The Boston Massacre": "A snow-covered Boston street at night. A line of British soldiers in red coats firing muskets into a chaotic crowd of angry colonists throwing snowballs and ice. Plumes of white gun smoke, dramatic historical painting style.",
  "The Boston Tea Party": "A moonlit harbor. Patriots disguised as Mohawk Indians dumping crates of tea off the deck of a wooden merchant ship into the dark water. Splash of water, dramatic moonlight reflecting on the waves.",
  "The Intolerable Acts": "A tense town hall meeting in Boston. A British military general in full dress uniform standing at a wooden podium reading a decree, while townspeople shout in protest. High drama, historic courtroom feel.",
  "First Continental Congress": "A historic brick assembly hall in Philadelphia. Elegant delegates in colonial attire seated in rows of wooden chairs, deeply engrossed in a passionate debate. Warm afternoon light streaming through large windows.",
  "Lexington and Concord": "A misty green common at dawn. A line of colonial minutemen in plain farming clothes facing a disciplined line of British redcoats. The first shot fires, with a small puff of white smoke. Atmospheric, tense morning mist.",
  "Common Sense": "A colonial printing press. A printer in an ink-stained leather apron lifting a freshly printed copy of Thomas Paine's 'Common Sense' pamphlet. Sunlight illuminating the bold title page. Inspiring, detailed.",
  "The Declaration of Independence": "The historic signing ceremony in Philadelphia. Thomas Jefferson, Benjamin Franklin, and John Adams presenting the parchment to John Hancock. Warm golden light, dignified historical painting aesthetics.",
  "Saratoga and The French Alliance": "A dramatic battlefield scene. British General Burgoyne surrendering his sword to American General Gates under a large oak tree. Soldiers in blue and red uniforms lining the field. Epic historical painting style.",
  "Victory at Yorktown": "A grand surrender ceremony. British troops marching out between lines of American and French soldiers under a clear blue sky. A sense of historic triumph, bright and victorious colors.",
  "A Deliberately Weak Government": "A dark, spartan administrative office in the 1780s. A single official sits at a wooden desk under a flickering candle, surrounded by stacks of unpaid war debt ledgers. Quiet, somber atmosphere.",
  "Successes and Failures": "A map room. Land surveyors in colonial attire laying out grid maps of the Northwest Territory on a large wooden table. Compass, ink wells, and blueprints. Bright, constructive lighting.",
  "Shays' Rebellion": "A winter scene in Massachusetts. A crowd of angry, armed farmers with muskets and pitchforks marching through deep snow toward a stone courthouse. Cold, grim, determined atmosphere.",
  "Calls for Reform": "A gathering of early American statesmen in a wood-paneled study. Alexander Hamilton and James Madison speaking urgently, pointing at drafts of letters on a table. Intellectual intensity, warm lamp light.",
  "The Great Compromise": "Inside the hot, crowded Philadelphia assembly hall. Delegates from large and small states debating intensely, gesturing toward a large blackboard detailing senate and house representation plans.",
  "Slavery and the Constitution": "A somber, tense debate in the constitutional convention. A Southern delegate in a white linen suit speaking forcefully from his seat, while Northern delegates listen with grave, concerned expressions.",
  "Hamilton's Financial Plan": "A bustling early American bank. Clerks in green waistcoats counting gold coins and issuing federal bond certificates to merchants. Clean, organized, prosperous federal aesthetic.",
  "The First Party System": "A public square in Philadelphia. Supporters of Hamilton and Jefferson standing on opposite sides, debating aggressively and holding partisan newspapers. Active, high-energy street scene.",
  "The Revolution of 1800": "A peaceful crowd gathered outside the Capitol building at dawn. Thomas Jefferson taking the oath of office in a simple dark coat, symbolizing a peaceful transition of power. Hopeful, soft morning light.",
  "The Louisiana Purchase": "A vast, wild river landscape. Lewis and Clark standing on a rocky cliff overlooking the winding Missouri River, looking out toward distant, snow-capped mountains. Epic, adventurous frontier style.",
  "Post-War Nationalism": "A grand, neoclassical harbor building decorated with American flags. A crowd of citizens in early 19th-century attire cheering as a modern American steamship enters the port. Proud, patriotic.",
  "The Missouri Compromise (1820)": "A giant map of the United States laid out on a congressional table. A red quill draws a sharp dividing line along the 36-30 parallel, separating free and slave territories. Tense, highly symbolic close-up.",
  "The Era of the Common Man": "A lively outdoor campaign rally. A charismatic politician standing on a wooden tree stump, speaking to a massive, cheering crowd of rugged farmers, laborers, and frontiersmen. High energy.",
  "The Bank War & Nullification": "A fierce political standoff. Andrew Jackson standing in front of the White House, holding a veto scroll like a sword, with the neoclassical Second Bank building in the background. Highly dramatic.",
  "Manifest Destiny": "A panoramic pioneer scene. A line of covered wagons moving across a vast, sunlit western prairie. A family looks out toward the golden horizon where the sun is setting. Inspiring, epic western scale.",
  "The Trail of Tears": "A tragic, heartbreaking winter scene. A line of Cherokee families wrapped in thin blankets, walking through a freezing, snow-covered forest escorted by mounted soldiers. Cold, somber, tragic.",
  "The Mexican-American War": "A dusty desert battlefield. American troops in blue uniforms charging up a rocky hill under a blazing sun, with a historic Mexican fortress in the background. High action, dramatic smoke.",
  "The Wilmot Proviso": "A heated evening session of the House of Representatives. A young congressman standing and waving a document, while Southern members rise to protest angrily. High-contrast gas-lamp lighting.",
  "The Compromise of 1850": "The Senate chamber. Henry Clay speaking passionately, supported by Daniel Webster, while John C. Calhoun watches grimly from his chair. Classic historical painting style, majestic and solemn.",
  "Bleeding Kansas": "A violent frontier clash. Armed free-state and pro-slavery settlers fighting on a dusty Kansas street. Smoke rising from a burning wooden cabin in the background. High action, gritty and intense.",
  "The Dred Scott Decision": "A dignified but somber portrait of Dred Scott. In the background, the columns of the Supreme Court building are shadowed by dark, ominous storm clouds. Highly symbolic and dramatic.",
  "John Brown's Raid": "A dark, rainy night at Harper's Ferry. John Brown and his small band of men in heavy coats, holding rifles and barricading the doors of a brick engine house. Intense, suspenseful lighting.",
  "The Election of Abraham Lincoln": "A campaign office filled with telegraph machines. Clerks shouting and throwing papers in the air as election returns show Lincoln's victory. A black-and-white portrait of Lincoln on the wall.",
  "Secession Winter": "A solemn state assembly hall in South Carolina. Delegates signing the Ordinance of Secession under a banner of the Palmetto flag. Tense, momentous historical atmosphere.",
  "From Union to Emancipation": "A dramatic nighttime scene. Abraham Lincoln sitting at his desk in the Oval Office, signing the Emancipation Proclamation by the light of a single oil lamp. Deeply reflective, historic.",
  "The Tide Turns and Victory": "A grand, historic union victory parade. Union soldiers in blue uniforms marching through a major city, greeted by cheering crowds of former slaves and citizens. Hopeful, triumphant, warm sunlight.",
};

const coldWarPrompts: Record<string, string> = {
  "The Yalta Conference (Feb 1945)": "The iconic big three photo brought to life. Churchill, Roosevelt, and Stalin seated side-by-side in heavy winter coats on the terrace of Livadia Palace. Serious, historic diplomatic atmosphere.",
  "The Iron Curtain Speech (1946)": "Winston Churchill standing at a wooden podium in a university hall, speaking with intense determination. Behind him hangs a large map of Europe showing a dark, heavy iron curtain splitting the continent. High contrast.",
  "The Berlin Blockade": "A low-altitude shot of a US C-54 cargo plane roaring over the rooftops of ruined Berlin. Excited children standing on a pile of rubble wave their hands as the plane prepares to land. Historic, hopeful.",
  "NSC-68": "A secret meeting in a Pentagon briefing room. High-ranking military officials in olive uniforms staring at a large chart displaying Soviet military expansion vs US defense budget lines. Warm, tense lighting.",
  "The Hungarian Uprising (1956)": "A dramatic street battle in Budapest. Angry citizens cheering as they pull down a massive bronze statue of Stalin, leaving only his boots on the pedestal. Smoke and debris, revolutionary action.",
  "Missiles in Cuba": "Close-up of a high-resolution black-and-white aerial reconnaissance photograph laid out on a table. A magnifying glass hovers over a group of tents and military vehicles labeled 'MRBM Launch Site'.",
  "Early Agreements": "A historic treaty room. Soviet and American diplomats shaking hands across a table after signing the Limited Test Ban Treaty of 1963. Flashbulbs from cameras illuminating the room.",
  "SALT I (1972)": "President Richard Nixon and General Secretary Leonid Brezhnev seated at a polished mahogany table, signing the historic SALT I agreement. Smiling, warm diplomatic atmosphere.",
  "The Invasion of Afghanistan (1979)": "A column of heavy Soviet tanks rolling down a rugged, dusty mountain pass in Afghanistan. Armed soldiers in winter gear watch from the tanks. Cold, imposing military power.",
  "Star Wars (SDI)": "A high-tech sci-fi military diagram of a satellite in orbit firing a laser beam to intercept an incoming ballistic missile above the Earth's atmosphere. Glowing blue and red technical hues.",
  "Economic Stagnation": "A bleak, grey Moscow street in the early 1980s. A long, orderly line of citizens in heavy wool coats waiting patiently in the snow outside a spartan bread shop. Somber, cold atmosphere.",
  "Glasnost (Openness)": "A lively public forum in Moscow. Citizens eagerly reading a newly uncensored newspaper showing bold headlines, heatedly debating in small groups. Vibrant, hopeful energy.",
  "Geneva and Reykjavik": "President Ronald Reagan and General Secretary Mikhail Gorbachev sitting in armchairs next to a warm fireplace at the Hofdi House in Reykjavik, talking intently without advisors. Cozy, intimate.",
  "The INF Treaty (1987)": "A grand White House ceremony. Reagan and Gorbachev signing the INF treaty, flanked by applauding dignitaries. Bright flashbulbs, historic breakthrough, warm international optimism.",
  "The Year of Miracles (1989)": "A joyous crowd of thousands of Berliners standing on top of the concrete Berlin Wall, dancing, cheering, and chipping away at the wall with hammers. Sparklers and bright streetlights at night.",
  "German Reunification (1990)": "A historic night at the Reichstag building. A massive crowd waving the unified German flag under a spectacular display of colorful fireworks. Bright, triumphant, and emotional.",
  "The End of History?": "A conceptual, peaceful sunset over a modern glass-and-steel city skyline, with a faint, transparent globe graphic overlaying the scene. A feeling of global integration and quiet optimism.",
};

function injectPrompts(filePath: string, promptMap: Record<string, string>) {
  console.log(`Processing file: ${filePath}`);
  let content = fs.readFileSync(filePath, "utf8");
  let count = 0;

  for (const [title, prompt] of Object.entries(promptMap)) {
    // We target title: "The Title" or title: 'The Title' or title: `The Title`
    // Ensure we do not add it twice by checking if visualPrompt already exists in the vicinity
    // We match title: "..." followed by slide properties up to the next slide closing brace or new slide
    const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    
    // We want to find: title: "Title" and verify if it lacks visualPrompt:
    // A robust regex to check if visualPrompt is in the same slide block:
    const regex = new RegExp(`(title:\\s*['"\`]${escapedTitle}['"\`],?\\s*(?:\\n\\s*[^}]*?)*?\\n\\s*)(points:|imagePlaceholder:|narrationScript:)`, 'g');
    
    // Let's test if visualPrompt is already present in this slide block
    // We can do a simpler string search first. If the file already contains visualPrompt: "...", we don't replace.
    // However, since some other slides have visualPrompt, we want to be safe.
    // If the slide block starting with the title doesn't have "visualPrompt:", we inject it.
    
    // Let's find index of title: "Title"
    let index = content.indexOf(`title: "${title}"`);
    if (index === -1) {
      index = content.indexOf(`title: '${title}'`);
    }
    if (index === -1) {
      index = content.indexOf(`title: \`${title}\``);
    }
    
    if (index !== -1) {
      // Find the next closing brace or slide end
      const blockStart = index;
      const blockEnd = content.indexOf("}", blockStart);
      const slideBlock = content.substring(blockStart, blockEnd);
      
      if (!slideBlock.includes("visualPrompt:") && !slideBlock.includes("teacherNote:")) {
        // We inject visualPrompt right after the title line
        const targetString = content.substring(blockStart, blockEnd);
        const replacement = targetString.replace(
          /title:\s*['"`]([^'"`]+)['"`],?/,
          `title: "$1",\n                visualPrompt: "${prompt.replace(/"/g, '\\"')}",`
        );
        content = content.replace(targetString, replacement);
        count++;
      }
    }
  }

  fs.writeFileSync(filePath, content, "utf8");
  console.log(`  Injected ${count} visual prompts.`);
}

injectPrompts(usaFile, usaPrompts);
injectPrompts(coldWarFile, coldWarPrompts);
console.log("Visual prompt injection complete!");
