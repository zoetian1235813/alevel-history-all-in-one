const fs = require('fs');
let fileObj = fs.readFileSync('src/pages/Slides.tsx', 'utf8');

const prompts = {
  "Absolute Monarchy": {
    narrationScript: "In 1774, Louis XVI inherited the throne of France, ruling as an absolute monarch. Divinely appointed, his power was theoretically limitless. He governed from the opulent palace of Versailles, far removed from the struggles of everyday citizens. Yet beneath the surface, his regime was constrained by deeply entrenched traditions, influential court factions, and regional courts known as parlements that fiercely defended aristocratic privileges.",
    visualPrompt: "Cinematic establishing shot. The golden gates of Versailles gleaming in the sunlight. Slow zoom in on a lavishly decorated room, where a young King Louis XVI sits uneasily on the throne, surrounded by whispering, richly dressed courtiers. Soft, volumetric lighting emphasizing the opulence and isolation. Cinematic, 4k."
  },
  "The Three Estates": {
    narrationScript: "French society was rigidly divided into Three Estates. The First Estate, the clergy, and the Second Estate, the nobility, comprised barely 2 percent of the population but held immense wealth and were largely exempt from taxes. The Third Estate, making up 98 percent of the people, bore the crushing weight of the nation's taxes—tithes to the church and tailles to the king—while having virtually no political voice.",
    visualPrompt: "Animated info-graphic style mixed with historical realism. A stark visual contrast: on one side, a bishop and an aristocrat feasting at a long table. On the other side, a massive crowd of peasants and urban workers straining to hold up the table, their faces exhausted. Dramatic lighting highlighting the inequality. Dark, moody, evocative."
  },
  "A Mountain of Debt": {
    narrationScript: "Then came the financial catastrophe. Eager to weaken their British rivals, France heavily bankrolled the American Revolutionary War. It cost the French crown over one billion livres. By 1788, the national debt had skyrocketed out of control. Over 50 percent of the state's revenue went purely towards paying interest on mounting loans, pushing the kingdom toward imminent bankruptcy.",
    visualPrompt: "A dimly lit counting room. A stressed royal treasurer is overwhelmed by massive ledgers. A close-up shows hands nervously stacking gold coins that slowly turn to dust or dissolve. Superimposed with chaotic scenes of battlefields in America. Tense, fast-paced montage, dramatic contrast, high production value."
  }
};

let modified = fileObj;

for (const [title, data] of Object.entries(prompts)) {
  const regex = new RegExp(`(title:\\s*"${title}",[\\s\\S]*?)(?:\\n\\s*\\},)`, 'm');
  modified = modified.replace(regex, `$1\n                narrationScript: ${JSON.stringify(data.narrationScript)},\n                visualPrompt: ${JSON.stringify(data.visualPrompt)},\n              },`);
}

fs.writeFileSync('src/pages/Slides.tsx', modified, 'utf8');
